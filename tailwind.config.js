/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    screens: {
      'xs': '400px',
      'sm': '640px', 
      'ml': '700px',
      'md': '768px', 
      'lg': '1024px', 
      'xl': '1280px', 
    },
    extend: {
      // Sampled from the portrait illustration
      colors: {
        canvas: '#181314',
        surface: '#231c1d',
        cream: '#fce4b4',
        paper: '#f5ece2',
        ember: '#f27a33',
        plum: '#54243c',
        ink: '#1a1110',
        select: '#3da9ff', // editor selection blue, only for the Figma-style chrome
      },
    },
  },
  plugins: [],
}
