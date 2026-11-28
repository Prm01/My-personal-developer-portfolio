/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Geist Variable', 'Geist', 'system-ui', 'sans-serif'],
        sans: ['Geist Variable', 'Geist', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono Variable', 'Geist Mono', 'ui-monospace', 'monospace'],
        serif: ['Newsreader', 'Georgia', 'serif']
      },
      colors: {
        neon: {
          emerald: '#10b981',
          mint: '#34d399',
          purple: '#a855f7',
          violet: '#8b5cf6',
          fuchsia: '#d946ef',
          amber: '#f59e0b'
        }
      },
      boxShadow: {
        'neon-emerald': '0 0 25px -4px rgba(16, 185, 129, 0.45)',
        'neon-purple': '0 0 30px -4px rgba(168, 85, 247, 0.45)',
        'neon-glow': '0 0 30px -4px rgba(168, 85, 247, 0.35), 0 0 40px -6px rgba(16, 185, 129, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
      }
    }
  },
  plugins: []
};
