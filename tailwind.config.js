/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#E63946', 50: '#FDE8EA' },
        secondary: { DEFAULT: '#1D3557', 50: '#E8EDF3' }
      }
    },
  },
  plugins: [],
}