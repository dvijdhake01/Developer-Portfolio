/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#080B12',
          secondary: '#0F172A',
          card: '#111827',
          cardHover: '#1E293B',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(99, 102, 241, 0.3)',
        },
        light: {
          bg: '#F8FAFC',
          secondary: '#F1F5F9',
          card: '#FFFFFF',
          cardHover: '#F8FAFC',
          border: 'rgba(0, 0, 0, 0.08)',
          borderHover: 'rgba(99, 102, 241, 0.3)',
        },
        accent: {
          primary: '#6366F1',
          secondary: '#8B5CF6',
          cyan: '#22D3EE',
          success: '#22C55E',
        },
        primary: {
          text: '#F8FAFC',
          textLight: '#0F172A',
        },
        secondary: {
          text: '#94A3B8',
          textLight: '#475569',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'orbit': 'orbit 20s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      },
      boxShadow: {
        'glow-sm': '0 0 15px -3px rgba(99, 102, 241, 0.15)',
        'glow-md': '0 0 25px -5px rgba(99, 102, 241, 0.25)',
        'glow-lg': '0 0 40px -10px rgba(99, 102, 241, 0.35)',
        'glow-cyan': '0 0 25px -5px rgba(34, 211, 238, 0.25)',
        'glow-purple': '0 0 25px -5px rgba(139, 92, 246, 0.25)',
      }
    },
  },
  plugins: [],
}
