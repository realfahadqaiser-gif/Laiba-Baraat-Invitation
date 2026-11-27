/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF6F0',
          warm: '#F5EFE6',
          paper: '#FBF8F3',
          deep: '#EDE3D2',
        },
        gold: {
          light: '#E6D2A8',
          champagne: '#D4BC8B',
          antique: '#B08D57',
          deep: '#8C6B37',
          foil: '#C5A059',
        },
        blush: {
          soft: '#F2E2E2',
          muted: '#E5C6C8',
          rose: '#C89598',
          deep: '#A46E72',
        },
        sage: {
          soft: '#E3E9DF',
          muted: '#9AAB94',
          deep: '#6D7F67',
        },
        espresso: {
          DEFAULT: '#3B2A22',
          muted: '#5C463B',
          soft: '#7A6356',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Lora"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 22px 60px -15px rgba(59, 42, 34, 0.16), 0 4px 20px -4px rgba(176, 141, 87, 0.12)',
        royal: '0 26px 68px -16px rgba(138, 92, 96, 0.18), 0 6px 24px -4px rgba(176, 141, 87, 0.14)',
        seal: '0 10px 28px rgba(59, 42, 34, 0.36), inset 0 2px 4px rgba(255, 248, 225, 0.65)',
        goldGlow: '0 0 38px rgba(197, 160, 89, 0.28)',
      },
    },
  },
  plugins: [],
};
