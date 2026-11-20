/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF2F9',
          100: '#D6DDF0',
          200: '#B0BFE0',
          300: '#7A91C4',
          400: '#4A6398',
          500: '#2A3F70',
          600: '#1A2B52',
          700: '#122041',
          800: '#0A1A3A',
          900: '#06122A',
        },
        gold: {
          50: '#FFF8E6',
          100: '#FFF3CD',
          200: '#FBE5A0',
          300: '#F2D068',
          400: '#E2B53C',
          500: '#C9A227',
          600: '#A8871C',
          700: '#856814',
          800: '#5E4A0E',
          900: '#3A2D08',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
