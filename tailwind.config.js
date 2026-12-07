/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#060709',
          900: '#0B0C10',
          850: '#101217',
          800: '#15181F',
          700: '#1E222B',
          600: '#2A303C',
        },
        sunset: {
          300: '#FFB57A',
          400: '#F59148',
          500: '#E86A2C',
          600: '#C44E18',
          900: '#3D1A0B',
        },
        organic: {
          300: '#8CE5AA',
          400: '#64CA88',
          500: '#45A668',
          600: '#2F7D4C',
          900: '#11291B',
        },
        orbital: {
          300: '#BCE6F8',
          400: '#7EC8EA',
          500: '#4DA6D4',
        },
        ash: {
          100: '#F3F4F6',
          200: '#D6DAE0',
          300: '#A5ACB8',
          400: '#7B8391',
          500: '#555C69',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        cinema: '0.28em',
        editorial: '0.16em',
      },
      boxShadow: {
        cinematic: '0 24px 80px -20px rgba(0, 0, 0, 0.85)',
        amberGlow: '0 0 60px -15px rgba(232, 106, 44, 0.35)',
        greenGlow: '0 0 60px -15px rgba(69, 166, 104, 0.35)',
      },
    },
  },
  plugins: [],
};
