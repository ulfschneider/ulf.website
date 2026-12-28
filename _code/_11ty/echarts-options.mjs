//The look of the charts in markdown
export default {
  defaults: {
    color: [
      "#007affa0",
      "#ffa500a0",
      "#008000a0",
      "#9370DBa0",
      "#FFD700a0",
      "#ff0000a0"
    ],
    renderOptions: {
      renderer: "svg"
    },
    aria: {
      show: true
    },
    toolbox: {
      feature: {
        restore: {},
        saveAsImage: {},
        dataView: {}
      }
    },
    title: {
      textStyle: {
        fontFamily: "'iA Writer Quattro', system-ui, sans-serif",
        fontSize: 18,
        color: "#262626"
      }
    },
    legend: {
      textStyle: {
        fontFamily: "'iA Writer Quattro', system-ui, sans-serif",
        fontSize: 16,
        color: "#262626"
      }
    },
    textStyle: {
      fontFamily: "'iA Writer Quattro', system-ui, sans-serif",
      fontSize: 18,
      color: "#262626"
    },
    grid: {
      left: 0, // eliminate left padding
      containLabel: true // keeps axis labels inside the grid
    },
    radar: {
      name: {
        textStyle: {
          color: "#262626"
        }
      },
      splitLine: {
        show: false
      },
      splitArea: {
        show: false
      }
    },
    series: {
      label: {
        textStyle: {
          fontFamily: "'iA Writer Quattro', system-ui, sans-serif",
          fontSize: 16,
          color: "#262626"
        }
      },
      markPoint: {
        label: {
          textStyle: {
            fontFamily: "'iA Writer Quattro', system-ui, sans-serif",
            fontSize: 16,
            color: "#262626"
          }
        }
      }
    },
    darkModeConfig: {
      title: {
        textStyle: {
          color: "#c3c3c3"
        }
      },
      radar: {
        name: {
          textStyle: {
            color: "#c3c3c3"
          }
        }
      },
      textStyle: {
        color: "#c3c3c3"
      },
      legend: {
        textStyle: {
          color: "#c3c3c3"
        }
      },
      series: {
        name: {
          textStyle: {
            color: "#c3c3c3"
          }
        },
        label: {
          textStyle: {
            color: "#c3c3c3"
          }
        },
        markLine: {
          lineStyle: {
            color: "#888"
          }
        },
        splitLine: {
          lineStyle: {
            color: "#888"
          }
        },
        markPoint: {
          label: {
            textStyle: {
              color: "#c3c3c3"
            }
          }
        }
      }
    }
  }
}
