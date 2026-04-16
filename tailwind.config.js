/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        brand: {
          dark: '#1A1917',
          surface: '#F4F3EF',
          accent: '#2D4EFF',
          'accent-light': '#CEC9FF',
        },
        platform: {
          youtube: '#CC3300',
          instagram: '#B5287A',
          tiktok: '#5046D4',
        },
      },
      animation: {
        'fade-slide': 'fadeSlide 0.4s ease-out forwards',
        'fade-in': 'fadeIn 0.35s ease-out forwards',
      },
      keyframes: {
        fadeSlide: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

