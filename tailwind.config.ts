import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        background: '#F8FAFC',
        foreground: '#0F172A',
        card: '#FFFFFF',
        'card-border': '#E2E8F0',
        'talk-blue': {
          DEFAULT: '#2563EB',
          dark: '#1D4ED8',
          darker: '#1E40AF',
          light: '#DBEAFE',
          softer: '#EFF6FF',
        },
        'talk-amber': {
          DEFAULT: '#F59E0B',
          dark: '#D97706',
          light: '#FEF3C7',
          softer: '#FFFBEB',
        },
        muted: '#F1F5F9',
        'muted-foreground': '#64748B',
        subtle: '#94A3B8',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(15 23 42 / 0.06), 0 4px 16px -4px rgb(15 23 42 / 0.08)',
        'card-hover': '0 2px 6px 0 rgb(15 23 42 / 0.08), 0 8px 24px -6px rgb(37 99 235 / 0.14)',
        sos: '0 8px 40px -8px rgb(245 158 11 / 0.45)',
      },
      keyframes: {
        'wave-pulse': {
          '0%, 100%': { transform: 'scaleY(0.35)', opacity: '0.6' },
          '50%': { transform: 'scaleY(1)', opacity: '1' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        'wave-pulse': 'wave-pulse 1.1s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.2, 0.6, 0.4, 1) infinite',
        'fade-up': 'fade-up 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-up': 'slide-up 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
