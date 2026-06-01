/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      colors: {
        ink: {
          950: '#050816',
          900: '#0a1020'
        },
        aura: {
          400: '#8b5cf6',
          500: '#6366f1',
          600: '#4f46e5'
        }
      },
      boxShadow: {
        glow: '0 0 40px rgba(99, 102, 241, 0.25)',
        glass: '0 20px 80px rgba(8, 12, 28, 0.35)'
      },
      backgroundImage: {
        aurora:
          'radial-gradient(circle at top left, rgba(139,92,246,0.35), transparent 32%), radial-gradient(circle at top right, rgba(59,130,246,0.28), transparent 24%), linear-gradient(135deg, #04060f 0%, #0b1021 50%, #050816 100%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.45, transform: 'scale(1)' },
          '50%': { opacity: 0.8, transform: 'scale(1.08)' }
        }
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        pulseGlow: 'pulseGlow 5s ease-in-out infinite'
      }
    }
  },
  plugins: []
};
