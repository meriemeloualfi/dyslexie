/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    'bg-dyslexia-dark-bg',
    'bg-dyslexia-light-bg',
    'text-dyslexia-dark-text',
    'text-dyslexia-light-text',
  ],
  theme: {
    extend: {
      colors: {
        dyslexia: {
          light: {
            bg: '#FAF4E5',
            card: '#F7F6EC', // You can darken this if it looks white
            text: '#2C2C2C',
            secondaryText: '#4B4B4B',
            accent: '#0077B6',
            active: '#90E0EF',
            success: '#84CC16',
            warning: '#F59E0B',
          },
          dark: {
            bg: '#1E293B',
            card: '#334155',
            text: '#E2E8F0',
            secondaryText: '#CBD5E1',
            accent: '#60A5FA',
            active: '#22D3EE',
            success: '#34D399',
            warning: '#FBBF24',
          },
        },
      },
    },
  },
  plugins: [],
};
