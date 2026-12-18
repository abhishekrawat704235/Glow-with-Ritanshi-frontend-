/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FBF7F2',
          deep: '#F3ECE3',
        },
        ink: {
          DEFAULT: '#221A18',
          soft: '#4A3F3B',
        },
        wine: {
          50: '#FBF1F2',
          100: '#F3DCE0',
          200: '#E3B4BC',
          300: '#CE8592',
          400: '#A84D5C',
          500: '#7C2E3B',
          600: '#6B2531',
          700: '#571E28',
          800: '#43171F',
          900: '#2F1015',
        },
        gold: {
          100: '#F2E6D2',
          200: '#E4CCA3',
          300: '#CBA76B',
          400: '#B8925A',
          500: '#9C7A47',
          600: '#7C6138',
        },
        blush: '#E9D6D1',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      letterSpacing: {
        wide2: '0.14em',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(34, 26, 24, 0.25)',
        card: '0 10px 30px -12px rgba(34, 26, 24, 0.18)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(18px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        reveal: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both',
        fadeIn: 'fadeIn 0.9s ease both',
        reveal: 'reveal 1s cubic-bezier(0.65,0,0.35,1) both',
      },
    },
  },
  plugins: [],
}
