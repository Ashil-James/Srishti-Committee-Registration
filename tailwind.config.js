/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          main: '#0B0C0E',
          secondary: '#101114',
          card: '#151619',
          elevated: '#26272B',
        },
        brand: {
          lime: '#FF7135',
          mint: '#72DAA5',
        },
        ink: {
          primary: '#F6F6F4',
          secondary: '#B9BAC1',
          muted: '#A0A2AC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderColor: {
        subtle: 'rgba(255,255,255, 0.08)',
        'subtle-strong': 'rgba(255,255,255, 0.14)',
      },
      boxShadow: {
        card: '0 14px 36px -20px rgba(0, 0, 0, 0.7)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #FF7135 0%, #72DAA5 100%)',
      },
    },
  },
  plugins: [],
};
