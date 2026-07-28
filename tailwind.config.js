/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Noto Serif Thai"', 'Georgia', 'serif'],
        sans: ['"Noto Sans Thai"', '"Inter"', 'sans-serif'],
      },
      colors: {
        forest: {
          50: '#eef5ee',
          100: '#dcebdc',
          200: '#b8d6b9',
          300: '#8fbd92',
          400: '#5fa065',
          500: '#3d7f43',
          600: '#2c6431',
          700: '#1f4a24',
          800: '#173a1c',
          900: '#0f2913',
        },
        cream: '#f4f6f2',
        sunset: '#e8622c',
        marigold: '#f2a541',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 41, 19, 0.06), 0 1px 8px rgba(15, 41, 19, 0.04)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
