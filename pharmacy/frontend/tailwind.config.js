export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        med: {
          bg: '#f4f8fb',
          ink: '#0f2742',
          primary: '#0a8f8a',
          accent: '#1c6dd0',
          danger: '#dc2626',
          warn: '#ea7a17',
          safe: '#15803d',
        },
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
