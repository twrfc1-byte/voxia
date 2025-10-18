import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0C1020',
        gold: '#D4AF37',
        lavenderGlow: '#BBAAF7',
        royal: '#2B6CB0',
      },
      backgroundImage: {
        'voxia-gradient': 'linear-gradient(135deg, #2B6CB0 0%, #D4AF37 100%)',
      },
      boxShadow: {
        glow: '0 0 20px rgba(187,170,247,0.35)',
      },
      borderRadius: {
        '2xl': '1.25rem',
      }
    },
  },
  plugins: [],
} satisfies Config
