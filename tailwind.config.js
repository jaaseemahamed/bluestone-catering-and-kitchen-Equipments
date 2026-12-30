/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bs: {
          navy: '#0B1933',
          navyDark: '#071021',
          navyHover: '#132447',
          blue: '#263A8B',
          blueHover: '#1D2D6E',
          cyan: '#00BBD4',
          cyanHover: '#00A3B9',
          cyanLight: '#E0F7FA',
          greyLight: '#F4F6F8',
          greyMuted: '#E5E9EE',
          textDark: '#17243B',
          textSecondary: '#64748B',
          textMuted: '#94A3B8',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'bs-card': '0 2px 8px -1px rgba(11, 25, 51, 0.06), 0 1px 3px -1px rgba(11, 25, 51, 0.04)',
        'bs-hover': '0 12px 24px -4px rgba(11, 25, 51, 0.12), 0 4px 8px -2px rgba(11, 25, 51, 0.05)',
        'bs-dropdown': '0 16px 32px -4px rgba(11, 25, 51, 0.16)',
      },
    },
  },
  plugins: [],
};
