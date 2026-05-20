export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: '#1565D8',
          dark: '#0d4fb5',
          light: '#e8f0fe',
        },
        teal: '#3dbda7',
        orange: '#FA8232',
        red: '#E53935',
        green: '#00B517',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
      },
      boxShadow: {
        sm: '0 1px 3px rgba(0,0,0,0.08)',
        md: '0 4px 16px rgba(0,0,0,0.10)',
        lg: '0 8px 32px rgba(0,0,0,0.13)',
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '12px',
      }
    },
  },
  plugins: [],
}
