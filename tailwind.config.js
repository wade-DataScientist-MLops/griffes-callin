/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'chat-bg': '#343541',
        'message-bg': '#444654',
        'user-bg': '#343541',
        'input-bg': '#40414f',
        'border-color': '#565869',
      }
    },
  },
  plugins: [],
}
