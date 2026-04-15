/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brutal-bg': '#f4f4f0',
        'brutal-yellow': '#FFE600',
        'brutal-pink': '#FF005C',
        'brutal-cyan': '#00F0FF',
        'brutal-green': '#00FF00',
        'brutal-purple': '#B000FF',
      },
      boxShadow: {
        'brutal': '8px 8px 0px 0px rgba(0,0,0,1)',
        'brutal-sm': '4px 4px 0px 0px rgba(0,0,0,1)',
        'brutal-lg': '12px 12px 0px 0px rgba(0,0,0,1)',
        'brutal-hover': '12px 12px 0px 0px rgba(0,0,0,1)',
      },
      fontFamily: {
        'mono': ['"Space Mono"', 'monospace'],
        'sans': ['"Space Mono"', 'monospace'],
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
      }
    },
  },
  plugins: [],
}
