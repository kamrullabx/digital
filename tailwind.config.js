import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  safelist: [
    // Ensure custom shadow utilities are generated even when used inside @apply
    'shadow-glow',
    'shadow-card',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        }
      },
      boxShadow: {
        'card': '0 10px 25px -8px rgba(0,0,0,0.15)',
        'glow': '0 8px 32px rgba(59,130,246,0.35)'
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #3b82f6 0%, #a855f7 50%, #f43f5e 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(59,130,246,.08), rgba(168,85,247,.08))'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite'
      }
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      'emerald',
      'corporate',
      'cupcake',
      'synthwave',
      'night',
    ],
    logs: false,
  },
}

