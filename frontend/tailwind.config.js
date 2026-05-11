export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:   '#0a0a0f',
        secondary: '#161622',
        accent:    '#e50914',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
      backgroundImage: {
        'radial-dark': 'radial-gradient(ellipse at center, #1a0a14 0%, #0a0a0f 70%)',
      }
    },
  },
  plugins: [],
}
