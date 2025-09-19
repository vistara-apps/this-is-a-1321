/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(200, 90%, 50%)',
        accent: 'hsl(30, 90%, 55%)',
        bg: 'hsl(220, 15%, 10%)',
        surface: 'hsl(220, 15%, 15%)',
        neutral: {
          100: 'hsl(220, 10%, 95%)',
          500: 'hsl(220, 10%, 50%)',
          900: 'hsl(220, 10%, 10%)',
        },
        success: 'hsl(140, 70%, 50%)',
        warning: 'hsl(40, 80%, 50%)',
        danger: 'hsl(0, 70%, 50%)',
        pengu: {
          green: 'hsl(120, 100%, 50%)',
          dark: 'hsl(220, 15%, 8%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.2)',
        'dropdown': '0 8px 24px hsla(0, 0%, 0%, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}