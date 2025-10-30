/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'matrix-green': '#00ff41',
        'terminal-green': '#00ff00',
        'dark-bg': '#0a0a0a',
        'terminal-bg': '#1a1a1a',
        'neon-cyan': '#00ffff',
        'neon-blue': '#0080ff',
        'neon-red': '#ff003c',
        'gray-terminal': '#333333',
        'gray-800': '#1f2937',
        'gray-700': '#374151',
        'gray-600': '#4b5563'
      },
      fontFamily: {
        'mono': ['Fira Code', 'JetBrains Mono', 'Courier New', 'monospace'],
        'code': ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      animation: {
        'blink': 'blink 1s infinite',
        'glitch': 'glitch 2s infinite',
        'matrix-rain': 'matrix-rain 20s linear infinite',
        'scan-line': 'scan-line 2s linear infinite',
        'flicker': 'flicker 0.15s infinite linear',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'bounce-slow': 'bounce 3s infinite'
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        'matrix-rain': {
          '0%': { transform: 'translateY(-100vh)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100vh)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'pulse-glow': {
          '0%': { boxShadow: '0 0 5px #00ff41, 0 0 10px #00ff41, 0 0 15px #00ff41' },
          '100%': { boxShadow: '0 0 10px #00ff41, 0 0 20px #00ff41, 0 0 30px #00ff41' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      },
      boxShadow: {
        'neon': '0 0 5px theme(colors.matrix-green), 0 0 20px theme(colors.matrix-green), 0 0 35px theme(colors.matrix-green)',
        'neon-cyan': '0 0 5px theme(colors.neon-cyan), 0 0 20px theme(colors.neon-cyan)',
        'neon-blue': '0 0 5px theme(colors.neon-blue), 0 0 20px theme(colors.neon-blue)',
        'terminal': 'inset 0 0 0 1px theme(colors.matrix-green), 0 0 20px rgba(0, 255, 65, 0.3)',
      }
    },
  },
  plugins: [],
};