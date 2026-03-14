/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary, #0f766e)',
        'primary-hover': 'var(--color-primary-hover, #0d9488)',
        surface: 'var(--color-surface, #f8fafc)',
      },
      fontFamily: {
        sans: ['var(--font-sans, system-ui, sans-serif)'],
      },
    },
  },
  plugins: [],
}
