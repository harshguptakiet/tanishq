import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', ...defaultTheme.fontFamily.sans],
        display: ['"Playfair Display"', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        primary: {
          DEFAULT: '#C28840',
          50: '#FFF8EE',
          100: '#F9EAD5',
          200: '#F0D2A7',
          300: '#E7BA79',
          400: '#DFA14C',
          500: '#C28840',
          600: '#9C6B32',
          700: '#754F24',
          800: '#4E3316',
          900: '#271708',
        },
        secondary: '#1F2A37',
        muted: '#6B7280',
        accent: '#FDE68A',
        brand: {
          DEFAULT: '#5E1F1A', // deep brown for icons/text
          50: '#FBEFED',
          100: '#F4D7D3',
          200: '#E9B4AD',
          300: '#DD9186',
          400: '#D17060',
          500: '#B95349',
          600: '#924138',
          700: '#6B2F28',
          800: '#451D18',
          900: '#1F0B08',
        },
      },
      boxShadow: {
        card: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}

