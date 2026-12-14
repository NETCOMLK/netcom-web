export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: '1rem' },
    extend: {
      colors: {
        navy: '#101B32',
        blue: { DEFAULT: '#164BFF', dark: '#0E3AD6' },
        orange: { DEFAULT: '#FF4B25', dark: '#E33E1B' },
        light: '#F5F7FA',
        muted: '#64748B'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        si: ['"Noto Sans Sinhala"', 'system-ui', 'sans-serif'],
        ta: ['"Noto Sans Tamil"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(16,27,50,0.15)',
        soft: '0 4px 20px -8px rgba(16,27,50,0.12)'
      }
    }
  },
  plugins: [
     require('@tailwindcss/typography'), 
  ],
}