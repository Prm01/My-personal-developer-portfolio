/** @type {import('tailwindcss').Config} */
// Drawing-sheet theme: deep green ink on graph paper, one marker-yellow accent.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Archivo Variable', 'Archivo', 'system-ui', 'sans-serif'],
        sans: ['Geist Variable', 'Geist', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono Variable', 'Geist Mono', 'ui-monospace', 'monospace'],
        hand: ['Kalam', 'Comic Sans MS', 'cursive'],
        serif: ['Newsreader', 'Georgia', 'serif']
      },
      colors: {
        // The site's green, retuned darker so it reads as drawing ink
        emerald: {
          50: '#eef4f0',
          100: '#d8e7de',
          200: '#b2cfbd',
          300: '#8cc7a8',
          400: '#7cc9a2',
          500: '#3e8a66',
          600: '#2a6e50',
          700: '#17533b',
          800: '#0e3b2e',
          900: '#0a2c22',
          950: '#061a14'
        },
        ink: '#0e3b2e',
        marker: { DEFAULT: '#f2c230', soft: '#fbe7a6' },
        paper: { DEFAULT: '#f1f3ee', dark: '#0a1310' }
      }
    }
  },
  plugins: []
};
