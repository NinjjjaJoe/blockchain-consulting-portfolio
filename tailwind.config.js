/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'navy-dark': '#0a1929',
        'navy-blue': '#1e3a5f',
        'accent-blue': '#3b82f6',
        'accent-gold': '#f59e0b',
        'text-dark': '#1f2937',
        'text-light': '#6b7280',
        'bg-light': '#f9fafb',
        'bg-white': '#ffffff',
      },
    },
  },
  plugins: [],
}
