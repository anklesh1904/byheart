/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ivory: '#FDFBF8',
        primary: '#6B4F3B',
        accent: '#C8A24C',
        secondary: '#F4EEE8',
        ink: '#1E1E1E',
        body: '#2B2B2B',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        luxury: 'linear-gradient(135deg, #FFF8F2, #F5EFE7, #E9DCCF)',
      },
      boxShadow: {
        luxury: '0 20px 45px rgba(107,79,59,0.15)',
      },
      animation: {
        shimmer: 'shimmer 2.8s linear infinite',
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
    },
  },
  plugins: [],
}
