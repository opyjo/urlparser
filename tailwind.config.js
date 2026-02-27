/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Avenir Next', 'Trebuchet MS', 'Verdana', 'sans-serif']
      },
      colors: {
        segment: {
          protocol: '#14532d',
          subdomain: '#1d4ed8',
          domain: '#7c3aed',
          tld: '#be185d',
          port: '#b45309',
          path: '#0f766e',
          query: '#1f2937',
          fragment: '#4c1d95'
        }
      },
      boxShadow: {
        soft: '0 10px 25px -10px rgba(15, 23, 42, 0.25)'
      }
    }
  },
  plugins: []
};
