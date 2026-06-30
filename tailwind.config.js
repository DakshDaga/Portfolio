/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Design System Tokens */
        background: 'var(--bg)',
        surface: 'var(--surface)',
        card: 'var(--card)',
        border: 'var(--border)',
        accent: {
          DEFAULT: '#00E676',
          hover: '#00C864',
        },
        success: '#22C55E',
        warning: '#FACC15',
        error: '#EF4444',
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      fontSize: {
        'hero': ['clamp(56px, 8vw, 96px)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'section': ['clamp(40px, 5vw, 64px)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'subtitle': ['clamp(24px, 3vw, 36px)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'card-title': ['clamp(18px, 2vw, 24px)', { lineHeight: '1.3' }],
        'body': ['clamp(15px, 1.5vw, 18px)', { lineHeight: '1.6' }],
        'caption': ['clamp(12px, 1.2vw, 14px)', { lineHeight: '1.5' }],
      },
      spacing: {
        '4.5': '1.125rem',
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'btn': '16px',
        'card': '24px',
        'container': '32px',
        'image': '28px',
        'pill': '999px',
      },
      maxWidth: {
        'reading': '700px',
        'content': '1280px',
        'container': '1440px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 8s ease-in-out 1s infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-subtle': 'bounceSubtle 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        'line-draw': 'lineDraw 1.5s ease-out forwards',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-33.33333%)' }, // Since we triplicate the array
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0, 230, 118, 0.3)' },
          '50%': { boxShadow: '0 0 0 12px rgba(0, 230, 118, 0)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(4px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        lineDraw: {
          '0%': { height: '0%' },
          '100%': { height: '100%' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)',
        'card-hover': '0 16px 48px rgba(0,0,0,0.16), 0 4px 12px rgba(0,0,0,0.08)',
        'glow-accent': '0 0 24px rgba(0, 230, 118, 0.2), 0 0 48px rgba(0, 230, 118, 0.1)',
        'glow-accent-strong': '0 0 32px rgba(0, 230, 118, 0.4)',
        'btn': '0 4px 16px rgba(0,0,0,0.12)',
        'btn-hover': '0 8px 24px rgba(0,0,0,0.2)',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'in-expo': 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1440px',
      },
      zIndex: {
        'loading': '9999',
        'cursor': '9998',
        'modal': '9000',
        'overlay': '8000',
        'navbar': '1000',
        'scroll-progress': '999',
        'floating': '100',
        'above': '10',
        'base': '1',
      },
    },
  },
  plugins: [],
};
