/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -18px rgba(15, 23, 42, 0.35)',
        soft: '0 12px 24px -20px rgba(15, 23, 42, 0.45)',
      },
      colors: {
        ink: {
          900: '#0f172a',
          700: '#334155',
          500: '#64748b',
          200: '#e2e8f0',
          100: '#f1f5f9',
        },
        surface: {
          100: '#ffffff',
          200: '#f8fafc',
          300: '#eef2f7',
        },
        brand: {
          900: '#111827',
          700: '#1f2937',
          100: '#f3f4f6',
        },
        accent: {
          pink: '#f472b6',
          emerald: '#34d399',
          violet: '#a78bfa',
          amber: '#fbbf24',
          sky: '#38bdf8',
        },
      },
    },
  },
  plugins: [],
}

