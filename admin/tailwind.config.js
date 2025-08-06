/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",                  // Include root HTML
    "./src/**/*.{js,ts,jsx,tsx}",    // Include all JS/TS/JSX/TSX in /src
  ],
  theme: {
    extend: {},                      // You can extend the default theme here
  },
  plugins: [],                       // Add Tailwind plugins here if needed
}
