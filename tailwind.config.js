/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: '#5b0b70',
        violet: '#7b1590',
        gold: '#d6ad58',
        ink: '#25142e',
        muted: '#6c6172',
        lavender: '#fcf9fc',
        borderSoft: '#eaddec',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(75, 18, 80, 0.08)',
        elevated: '0 16px 45px rgba(61, 20, 74, 0.12)',
      },
    },
  },
  plugins: [],
};
