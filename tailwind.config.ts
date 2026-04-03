import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Deep navy background
        navy: {
          50: '#f0f2f8',
          100: '#d9dff0',
          200: '#b3bfe1',
          300: '#8d9fd2',
          400: '#677fc3',
          500: '#4160b4',
          600: '#2e4a9a',
          700: '#1e3270',
          800: '#121e45',
          900: '#0A0E1A',
          950: '#05080f',
        },
        // Warm gold accent
        gold: {
          50: '#fdf8ee',
          100: '#faefd0',
          200: '#f5de9f',
          300: '#efc86a',
          400: '#e8b340',
          500: '#C9A96E',
          600: '#b8975a',
          700: '#9a7a3f',
          800: '#7d6135',
          900: '#664f2d',
        },
        // Ivory/cream
        ivory: {
          50: '#FEFCF9',
          100: '#FAF8F5',
          200: '#F5F0E8',
          300: '#EDE5D5',
          400: '#DDD0BB',
          500: '#C8B99A',
        },
        // Warm charcoal
        charcoal: {
          50: '#f7f6f4',
          100: '#eeebe6',
          200: '#ddd7cc',
          300: '#c7bcad',
          400: '#ae9e8c',
          500: '#9b8878',
          600: '#8a7669',
          700: '#736057',
          800: '#5e4f49',
          900: '#4d413d',
          950: '#292219',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        accent: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-md': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['1.875rem', { lineHeight: '1.25' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      aspectRatio: {
        '3/4': '3 / 4',
        '4/3': '4 / 3',
        '5/3': '5 / 3',
        '16/9': '16 / 9',
        '21/9': '21 / 9',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-luxury': 'linear-gradient(135deg, var(--tw-gradient-stops))',
        'gradient-overlay': 'linear-gradient(to bottom, transparent 0%, rgba(10, 14, 26, 0.7) 100%)',
        'gradient-overlay-strong': 'linear-gradient(to bottom, rgba(10,14,26,0.2) 0%, rgba(10,14,26,0.85) 100%)',
        'gradient-hero': 'linear-gradient(to right, rgba(10,14,26,0.8) 0%, rgba(10,14,26,0.3) 60%, transparent 100%)',
        'gradient-gold': 'linear-gradient(135deg, #C9A96E 0%, #e8c48a 50%, #b8975a 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in-left': 'slideInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
