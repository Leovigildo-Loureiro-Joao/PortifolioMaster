/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#080d18',
        light: '#e2e8f0',
        primary: '#22d3ee',
        primary_hover: '#67e8f9',
        secondry: '#818cf8',
        secondry_hover: '#a5b4fc',
        custom_color: '#242752',
        text_color: '#94a3b8',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      screens: {
        'lg': { 'max': '1024px' },
      },
      backgroundImage: {
        "sombra": "url('/assets/images/Grupo12.png')",
      },
      borderRadius: {
        boder_radius_big: "100%",
        boder_radius: "8px",
      },
      fontSize: {
        "title": "2.4rem",
        "subtitle": "1.5rem",
        "Bigsubtitle": "1.6rem",
        "bigTitle": "3rem",
        "Bigprg": "1.4rem",
        "prg": "1.2rem",
        "smprg": "1rem",
      },
      animation: {
        'fadeIn': 'fadeIn 0.8s ease-in-out',
        'slideUp': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
