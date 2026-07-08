export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: '#0C0C0C',
        muted: '#6F6F6F',
      },
    },
  },
  plugins: [],
}
