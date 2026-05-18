/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        plex: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        plexMono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: '#0a0a0b',
        'obsidian-elev': '#141416',
        'obsidian-card': '#18181c',
        titanium: '#f4f4f9',
        steel: '#8a8a92',
        graphite: '#5a5a62',
        'volt-blue': '#1d4ed8',
        'volt-blue-soft': 'rgba(29, 78, 216, 0.12)',
        'volt-blue-glow': 'rgba(29, 78, 216, 0.35)',
      },
      keyframes: {
        blink: { '0%, 50%': { opacity: '1' }, '51%, 100%': { opacity: '0' } },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        scan: 'scan 8s linear infinite',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'pulse-slow': 'pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
