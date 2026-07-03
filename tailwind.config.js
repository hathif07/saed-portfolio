/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: '#000000',
        foreground: '#FFFFFF',
        border: '#1a1a1a',
        input: '#1a1a1a',
        ring: '#DDDDDD',
        card: { DEFAULT: '#0a0a0a', foreground: '#FFFFFF' },
        popover: { DEFAULT: '#0a0a0a', foreground: '#FFFFFF' },
        primary: { DEFAULT: '#FFFFFF', foreground: '#000000' },
        secondary: { DEFAULT: '#111111', foreground: '#FFFFFF' },
        muted: { DEFAULT: '#111111', foreground: '#888888' },
        accent: { DEFAULT: '#1a1a1a', foreground: '#FFFFFF' },
        destructive: { DEFAULT: '#555555', foreground: '#FFFFFF' },
        ink: {
          50:  '#DDDDDD',
          100: '#BBBBBB',
          200: '#888888',
          300: '#555555',
          400: '#333333',
          500: '#222222',
          600: '#181818',
          700: '#111111',
          800: '#0a0a0a',
          900: '#050505',
          950: '#000000',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      letterSpacing: {
        tightest: '-0.06em',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
