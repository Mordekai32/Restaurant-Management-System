/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          50: '#fff5f5',
          100: '#fed7d7',
          200: '#feb2b2',
          500: '#f56565',
          600: '#e53e3e',
          700: '#c53030',
        }
      }
    },
  },
  plugins: [],
}
