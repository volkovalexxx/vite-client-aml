/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'trust-blue': '#0500FF',
        'trust-black': '#1B1B1C',
        'trust-white': '#FFFFFF',
        'light-black': '#242426',
        'trust-light-blue': '#2ECCFF',
        'base-white': '#F4F4F7',
        'tint-blue': '#DBDCE5',
      },
      fontFamily: {
        'inter': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        'screen-max': '1200px',
      },
    },
  },
  plugins: [],
}
