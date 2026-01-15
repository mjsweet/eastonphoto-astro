/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5f0',
          100: '#f3e8dc',
          200: '#e5ceb8',
          300: '#d5ae8c',
          400: '#c48c5f',
          500: '#b87245',
          600: '#a95f3a',
          700: '#8c4a31',
          800: '#723d2d',
          900: '#5e3428',
          950: '#331914',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      fontSize: {
        '2xs': '0.625rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      aspectRatio: {
        '4/3': '4 / 3',
        '3/4': '3 / 4',
        '2/3': '2 / 3',
        '3/2': '3 / 2',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '72ch',
            color: '#404040',
            a: {
              color: '#a95f3a',
              '&:hover': {
                color: '#8c4a31',
              },
            },
            h1: {
              fontFamily: 'Playfair Display, serif',
              fontWeight: '600',
            },
            h2: {
              fontFamily: 'Playfair Display, serif',
              fontWeight: '600',
            },
            h3: {
              fontFamily: 'Playfair Display, serif',
              fontWeight: '600',
            },
          },
        },
      },
    },
  },
  plugins: [],
};
