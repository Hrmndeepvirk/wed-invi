import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#FFD97D',
          bright: '#FFD700',
          dark: '#8B6914',
          rose: '#B8860B',
        },
        cream: '#F5E6C8',
        ivory: '#F8F4E8',
        pearl: '#F0EDE4',
        maroon: {
          DEFAULT: '#5C1A2A',
          dark: '#3D0D18',
          deep: '#1E0509',
        },
        burgundy: '#7A1A3A',
        'rose-gold': '#B76E79',
        'dark-bg': '#080503',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        script: ['Great Vibes', 'cursive'],
        punjabi: ['Noto Serif Gurmukhi', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #8B6914, #C9A84C, #FFD97D, #C9A84C, #8B6914)',
        'gold-radial': 'radial-gradient(ellipse, #C9A84C 0%, #8B6914 50%, transparent 70%)',
        'dark-radial': 'radial-gradient(ellipse at center, #1a0a05 0%, #080503 100%)',
        'maroon-glow': 'radial-gradient(ellipse, rgba(92,26,42,0.4) 0%, transparent 70%)',
      },
      animation: {
        'gold-shimmer': 'goldShimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'petal-fall': 'petalFall 8s linear infinite',
        'bokeh': 'bokeh 15s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'text-reveal': 'textReveal 1s ease-out forwards',
        'border-glow': 'borderGlow 2s ease-in-out infinite',
      },
      keyframes: {
        goldShimmer: {
          '0%': { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201,168,76,0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(201,168,76,0.7), 0 0 120px rgba(201,168,76,0.3)' },
        },
        rotateSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10%) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        bokeh: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.06' },
          '33%': { transform: 'translate(40px, -50px) scale(1.2)', opacity: '0.12' },
          '66%': { transform: 'translate(-30px, 30px) scale(0.8)', opacity: '0.08' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.8)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        textReveal: {
          from: { clipPath: 'inset(0 100% 0 0)', opacity: '0' },
          to: { clipPath: 'inset(0 0% 0 0)', opacity: '1' },
        },
        borderGlow: {
          '0%, 100%': { borderColor: 'rgba(201,168,76,0.2)' },
          '50%': { borderColor: 'rgba(201,168,76,0.6)' },
        },
      },
      boxShadow: {
        'gold': '0 0 30px rgba(201,168,76,0.3)',
        'gold-lg': '0 0 60px rgba(201,168,76,0.4), 0 0 120px rgba(201,168,76,0.15)',
        'glass': '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
        'glass-lg': '0 20px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)',
        'maroon': '0 0 40px rgba(92,26,42,0.5)',
      },
    },
  },
  plugins: [],
};

export default config;