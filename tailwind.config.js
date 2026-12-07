/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#112250',
        royal: '#3C507D',
        'soft-white': '#F5F0E9',
        gold: '#E0C58F',
        'light-blue': '#D9CBC2',
        charcoal: '#1E2B50',
        'sand-alt': '#EDE5DD',
        card: '#FBF8F3',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        editorial: ['DM Serif Display', 'serif'],
      },
    },
  },
  plugins: [],
}
