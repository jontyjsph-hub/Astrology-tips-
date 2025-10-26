/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'light-orange': '#FF7A00',
        'gold': '#EFB60A',
        'dark-orange': '#CC6200',
      },
    },
  },
  plugins: [],
};
