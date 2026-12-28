//this will be processed during the build
let site = {}

const BUILD_VERSION = site.buildTimestamp || ""

//The current styles, scripts and fonts, and a version that changes with them
const ASSET_URLS = site.assets || []
const ASSET_VERSION = site.assetVersion || ""

const CACHE_NAME = site.cache?.name || ""

//a string in the site data, because regular expressions do not survive the build
const IGNORE_CACHE_PATTERN = site.cache?.ignoreCacheRegex
  ? new RegExp(site.cache.ignoreCacheRegex)
  : undefined

const OFFLINE_URL = site.cache?.offlineUrl || "/offline/"

const NO_CACHE_URLS = site.cache?.noCacheUrls || []

const CACHE_FIRST_URLS = site.cache?.cacheFirstUrls || []

const PRE_CACHE_URLS = site.cache?.preCacheUrls || []

//The search has fixed names, but points to files that change with every deploy
const NETWORK_FIRST_URLS = [/^\/pagefind\//]

//The dev server uses the same names while files are changing
const IS_DEVELOPMENT = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(
  location.hostname
)

//Use a cached copy, when there is one, if the network takes longer than this
const NETWORK_TIMEOUT_MILLIS = 3000

const REVALIDATE_AFTER_MINUTES = 5

//Caches without a version survive a deploy. Saved pages are kept
//until styles or scripts change, because they would not fit together.
function makeCacheName(cacheType, version = "") {
  return `${CACHE_NAME ? CACHE_NAME + "-" : ""}${cacheType}${version}`
}

const SCRIPT_CACHE_NAME = makeCacheName("script")
const HTML_CACHE_NAME = makeCacheName("html", ASSET_VERSION)
const CSS_CACHE_NAME = makeCacheName("css")
const IMAGE_CACHE_NAME = makeCacheName("image")
const FONT_CACHE_NAME = makeCacheName("font")
const JSON_CACHE_NAME = makeCacheName("json", BUILD_VERSION)

//maxAgeMinutes < 0: do not use the cache
//maxAgeMinutes = 0: cache forever
//maxAgeMinutes > 0: cache for the amount of minutes
//networkFirst: use the cache only if the network fails or is too slow
//revalidate: respond from the cache and refresh the entry in the background
const CACHE_SETTINGS = {
  [SCRIPT_CACHE_NAME]: {
    maxAgeMinutes: 60 * 24 * 30, //expire scripts after 30 days
    revalidate: true
  },
  [FONT_CACHE_NAME]: {
    maxAgeMinutes: 60 * 24 * 300 //expire fonts after 300 days
  },
  [HTML_CACHE_NAME]: {
    maxAgeMinutes: 60 * 24 * 30, //expire html entries after 30 days
    maxItems: 200,
    networkFirst: true
  },
  [CSS_CACHE_NAME]: {
    maxAgeMinutes: 60 * 24, //expire css after one day
    networkFirst: true //except for the site styles, see isVersioned
  },
  [JSON_CACHE_NAME]: {
    maxAgeMinutes: 60 * 24 //expire json after one day
  },
  [IMAGE_CACHE_NAME]: {
    maxAgeMinutes: 60 * 24 * 10, //expire images after 10 days
    maxItems: 100, //cache this amount of images, not more
    revalidate: true //except for converted images, see isVersioned
  }
}

//// events

addEventListener("install", (event) => {
  event.waitUntil(preCache())
  skipWaiting()
})

addEventListener("activate", (event) => {
  event.waitUntil(
    Promise.all([
      clearOldCaches(),
      //request pages while the service worker is still starting
      registration.navigationPreload?.enable(),
      clients.claim()
    ])
  )
})

addEventListener("message", (event) => {
  //the trimCache command is sent by the page where the service worker is registered
  //https://medium.com/@brandonrozek/limiting-the-cache-in-service-workers-revisited-f0245713e67e
  if (event.data?.command == "trimCache") {
    event.waitUntil(trimCaches())
  }
})

addEventListener("fetch", (event) => {
  const { request } = event

  //the browser handles everything that would never be cached,
  //for instance videos that are requested in parts
  if (
    request.method != "GET" ||
    request.headers.has("range") ||
    !request.url.startsWith("http") ||
    !getCacheName(request)
  ) {
    return
  }

  log(`Requesting ${request.url}`)
  event.respondWith(
    isNetworkFirst(request) ? networkFirst(event) : cacheFirst(event)
  )
})

//// strategies

async function networkFirst(event) {
  const { request } = event
  const fromNetwork = fetchAndCache(event)
  //keep going when a cached copy is used, to have a fresh copy next time
  event.waitUntil(fromNetwork.catch(() => {}))

  const cached = await matchCache(request)
  try {
    if (!cached) {
      return await fromNetwork
    }
    return (await Promise.race([fromNetwork, networkTimeout()])) || cached
  } catch (error) {
    log(`Network failed for ${request.url}: ${error}`)
    //an expired copy is better than nothing
    return cached || fallback(request)
  }
}

async function cacheFirst(event) {
  const { request } = event
  const cached = await matchCache(request)

  if (cached && !isExpired(cached)) {
    log(`Responding from cache ${request.url}`)
    if (shouldRevalidate(request, cached)) {
      event.waitUntil(
        fetchAndCache(event).catch((error) =>
          log(`Could not refresh ${request.url}: ${error}`)
        )
      )
    }
    return cached
  }

  try {
    const response = await fetchAndCache(event)
    return !response.ok && cached ? cached : response
  } catch (error) {
    log(`Network failed for ${request.url}: ${error}`)
    return cached || fallback(request)
  }
}

//Respond as soon as the network does, the cache is written in the background
async function fetchAndCache(event) {
  const { request } = event
  const response = (await event.preloadResponse) || (await fetch(request))

  if (isValidToCache(request, response)) {
    event.waitUntil(putIntoCache(request, response.clone()))
  }
  return response
}

function networkTimeout() {
  return new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MILLIS))
}

async function fallback(request) {
  const offlinePage =
    request.mode == "navigate" &&
    (await caches.match(OFFLINE_URL, { cacheName: HTML_CACHE_NAME }))
  return offlinePage || Response.error()
}

//// rules

function isNetworkFirst(request) {
  if (IS_DEVELOPMENT && isScriptOrStyle(request)) {
    return true
  }
  if (matchesUrl(NETWORK_FIRST_URLS, request)) {
    return true
  }
  if (
    matchesUrl(CACHE_FIRST_URLS, request) ||
    matchesUrl(PRE_CACHE_URLS, request) ||
    isVersioned(request)
  ) {
    return false
  }
  return CACHE_SETTINGS[getCacheName(request)].networkFirst === true
}

function shouldRevalidate(request, cached) {
  if (
    !CACHE_SETTINGS[getCacheName(request)].revalidate ||
    isVersioned(request)
  ) {
    return false
  }
  const cachedAt = Date.parse(cached.headers.get("date")) || 0
  return cachedAt + REVALIDATE_AFTER_MINUTES * 60 * 1000 < Date.now()
}

//Files with a fingerprint of their content in their name never change,
//like /css/style-1a2b3c4d.css or the converted image /img/zvzBBZsIPb-900.webp
function isVersioned(request) {
  const { origin, pathname } = new URL(request.url)
  return (
    origin == location.origin &&
    (/^\/(css|js|fonts)\/[\w-]+-[0-9a-f]{8}\.\w+$/.test(pathname) ||
      /^\/img\/[\w-]{10}-\d+\.(webp|svg)$/.test(pathname))
  )
}

function isScriptOrStyle(request) {
  return [SCRIPT_CACHE_NAME, CSS_CACHE_NAME].includes(getCacheName(request))
}

function isHtmlRequest(request) {
  return (
    request.mode == "navigate" ||
    request.destination == "document" ||
    //pages requested by a script
    (request.destination == "" && new URL(request.url).pathname.endsWith("/"))
  )
}

//undefined for everything that is not cached
function getCacheName(request) {
  const { pathname } = new URL(request.url)
  if (isHtmlRequest(request)) {
    return HTML_CACHE_NAME
  } else if (/\.(json|(web)?manifest)$/i.test(pathname)) {
    return JSON_CACHE_NAME
  } else if (/\.(js|mjs)$/i.test(pathname)) {
    return SCRIPT_CACHE_NAME
  } else if (/\.css2?$/i.test(pathname)) {
    return CSS_CACHE_NAME
  } else if (/\.(woff2?|ttf|otf|sfnt)$/i.test(pathname)) {
    return FONT_CACHE_NAME
  } else if (/\.(jpg|jpeg|webp|ico|png|gif|svg)$/i.test(pathname)) {
    return IMAGE_CACHE_NAME
  }
}

function isValidToCache(request, response) {
  return (
    //only complete and successful responses,
    //this also excludes opaque responses, which have the status 0
    response.ok &&
    response.status != 206 &&
    CACHE_SETTINGS[getCacheName(request)].maxAgeMinutes >= 0 &&
    !matchesUrl(NO_CACHE_URLS, request)
  )
}

//The urls can be strings or regular expressions
function matchesUrl(urls, request) {
  const { origin, pathname, search } = new URL(request.url)
  return (
    origin == location.origin &&
    urls.some((url) =>
      url instanceof RegExp
        ? url.test(pathname + search)
        : url == pathname || url == pathname + search
    )
  )
}

//// cache

//The search index is requested with a changing timestamp,
//without removing it, each search would add another cache entry
function getCacheKey(request) {
  return matchesUrl(NETWORK_FIRST_URLS, request)
    ? request.url.split("?")[0]
    : request
}

function matchCache(request) {
  return caches
    .match(getCacheKey(request), { cacheName: getCacheName(request) })
    .catch((error) => log(`Could not read cache: ${error}`))
}

//A failure, for instance because the storage is full, must not affect the response
async function putIntoCache(request, response) {
  const cacheName = getCacheName(request)
  try {
    const cache = await caches.open(cacheName)
    await cache.put(
      getCacheKey(request),
      withExpiration(response, CACHE_SETTINGS[cacheName].maxAgeMinutes)
    )
  } catch (error) {
    console.warn(`Could not cache ${request.url}: ${error}`)
  }
}

//Stores the expiration in the self-invented `cache-expires` header
function withExpiration(response, maxAgeMinutes) {
  const headers = new Headers(response.headers)
  if (maxAgeMinutes > 0) {
    const expires = new Date(Date.now() + maxAgeMinutes * 60 * 1000)
    headers.set("cache-expires", expires.toUTCString())
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}

function isExpired(response) {
  const expires = Date.parse(response.headers.get("cache-expires"))
  return expires < Date.now() //false without an expiration
}

//The installation fails if one of the urls is not available,
//the browser will try again later
async function preCache() {
  await Promise.all(
    PRE_CACHE_URLS.map(async (url) => {
      const request = new Request(url, { cache: "no-cache" })
      if (isVersioned(request) && (await matchCache(request))) {
        return
      }
      const response = await fetch(request)
      if (!response.ok) {
        throw new Error(`Pre-caching ${url} failed: ${response.status}`)
      }
      await putIntoCache(request, response)
    })
  )
}

async function clearOldCaches() {
  const cacheNames = await caches.keys()
  await Promise.allSettled(
    cacheNames
      .filter((name) => !CACHE_SETTINGS[name])
      .filter((name) => !IGNORE_CACHE_PATTERN?.test(name))
      .map((name) => caches.delete(name))
  )
  await clearOldAssets()
}

//Removes styles, scripts and fonts that are not part of the current build
async function clearOldAssets() {
  for (const cacheName of [
    SCRIPT_CACHE_NAME,
    CSS_CACHE_NAME,
    FONT_CACHE_NAME
  ]) {
    const cache = await caches.open(cacheName)
    const outdated = (await cache.keys()).filter(
      ({ url }) =>
        /^\/(css|js|fonts)\//.test(new URL(url).pathname) &&
        new URL(url).origin == location.origin &&
        !ASSET_URLS.includes(new URL(url).pathname)
    )
    await Promise.all(outdated.map((key) => cache.delete(key)))
  }
}

//Removes the oldest entries
//https://medium.com/@adactio/cache-limiting-in-service-workers-d6741361ca19
async function trimCaches() {
  for (const [cacheName, { maxItems }] of Object.entries(CACHE_SETTINGS)) {
    if (maxItems) {
      const cache = await caches.open(cacheName)
      const keys = (await cache.keys()).filter(
        (key) => !matchesUrl(PRE_CACHE_URLS, key)
      )
      const surplus = keys.slice(0, Math.max(0, keys.length - maxItems))
      await Promise.all(surplus.map((key) => cache.delete(key)))
    }
  }
}

function log(...message) {
  if (IS_DEVELOPMENT) {
    console.log(...message)
  }
}
