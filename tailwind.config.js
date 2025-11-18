/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "gemini-blue": "#4285F4",
        "gemini-dark-bg": "#0d0d0d",
        "gemini-dark-surface": "#1a1a1a",
        "gemini-dark-text": "#e5e5e5"
      }
    },
  },
  plugins: [],
};
