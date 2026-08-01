/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--primary-color, #e11d48)',
          secondary: 'var(--secondary-color, #0f172a)',
        }
      }
    },
  },
  plugins: [],
}
