/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'zen-bg': '#eef2f6',
        'zen-card': '#f8f9fa',
        'zen-text': '#2d3436',
        'zen-muted': '#636e72',
        'zen-red': '#d63031',
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'sans-serif'],
      },
      keyframes: {
        'double-pulse': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '5%': { opacity: '1' },
          '25%': { transform: 'scale(3)', opacity: '0' }, // Expand significantly to 3x
          '26%': { transform: 'scale(0.8)', opacity: '0' }, // Reset
          '31%': { opacity: '1' },
          '56%': { transform: 'scale(3)', opacity: '0' },
          '100%': { transform: 'scale(0.8)', opacity: '0' },
        }
      },
      animation: {
        'double-pulse': 'double-pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite', // 3s total, easing for silky feel
      }
    },
  },
  plugins: [],
}
