/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#101010',
        surface: {
          base: '#101010',
          elevated: '#181818',
          card: '#151515',
          cardHover: '#1D1D1D',
          border: '#262626',
          borderSubtle: '#1F1F1F',
          borderHighlight: '#3E3E3E',
        },
        primary: '#F5F3EF',
        secondary: '#A3A3A3',
        muted: '#737373',
        accent: {
          DEFAULT: '#B8A27C',
          hover: '#C8B695',
          deep: '#8F7B59',
          faint: 'rgba(184, 162, 124, 0.12)',
          border: 'rgba(184, 162, 124, 0.28)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Newsreader', '"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        wideEditorial: '0.15em',
        widerEditorial: '0.25em',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
