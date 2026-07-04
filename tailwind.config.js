/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'matte-black': '#0D0D0D',
        'dark-graphite': '#1A1A1A',
        'amber-gold': '#C88A2E',
        'emerald-glow': '#39FF14',
        'glass-white': '#F5F5F5',
      },
      fontFamily: {
        sans: ['Rajdhani', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
