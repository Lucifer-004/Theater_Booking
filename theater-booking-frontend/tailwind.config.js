/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        secondary: '#ec4899',
        'bg-dark': '#0f172a',
        'text-primary': '#f8fafc',
        'text-secondary': '#94a3b8',
        accent: '#10b981',
      }
    },
  },
  plugins: [],
}
