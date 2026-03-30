const plugin = require('tailwindcss/plugin')

/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: 'jit',
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      bgGradientDeg: {
        75: '75',
      }
    },
  },
  plugins: [
    plugin(function ({ matchUtilities, theme }) {
      matchUtilities(
        {
          'bg-gradient': (percentage) => {
            let percents = 0;

            if (percentage == 50) {
              return {
                'background-image': `linear-gradient(90deg, gray 50%, rgb(218,165,33) 50%)`,
              }
            }

            if (percentage > 50) {
              percents = 90 + ((360 * (percentage)) / 100);;

              return {
                'background-image': `linear-gradient(90deg, transparent 50%, rgb(218,165,33) 50%), linear-gradient(${percents}deg, rgb(218,165,33) 50%, lightgray 50%)`,
              }
            }

            percents = 90 + ((360 * percentage) / 100);

            return {
              'background-image': `linear-gradient(90deg, gray 50%, transparent 50%), linear-gradient(${percents}deg, rgb(218,165,33) 50%, gray 50%)`,
            }
          },
        },
        // {
        //   // values from config and defaults you wish to use most
        //   values: Object.assign(
        //     theme('bgGradientDeg', {}), // name of config key. Must be unique
        //     {
        //       10: '10', // bg-gradient-10
        //       15: '15deg',
        //       20: '20deg',
        //       25: '25deg',
        //       30: '30deg',
        //       45: '45deg',
        //       60: '60deg',
        //       90: '90deg',
        //       120: '120deg',
        //       135: '135deg',
        //     }
        //   )
        // }
        { values: theme('bgGradientDeg') }
      )
    }),
    require("daisyui"),
  ],
  daisyui: {
    styled: true,
    themes: [
      {
        dark: {
          "primary": "#e5e7eb",
          "secondary": "#daa521",
          "accent": "#1FB2A6",
          "neutral": "#191D24",
          "base-100": "#2A303C",
          "info": "#3ABFF8",
          "success": "#36D399",
          "warning": "#FBBD23",
          "error": "#b91c1c",
        }
      },
      {
        light: {
          "primary": "#374151",
          "secondary": "#daa521",
          "accent": "#1FB2A6",
          "neutral": "#f3f4f6",
          "base-100": "#2A303C",
          "info": "#3ABFF8",
          "success": "#36D399",
          "warning": "#FBBD23",
          "error": "#b91c1c",
        }
      }
    ],
    base: true,
    utils: true,
    logs: true,
    rtl: false,
    prefix: "",
  }
}
