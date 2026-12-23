/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5936D9',
          50: '#F3F0FC',
          100: '#E6DFFA',
          200: '#CEC0F4',
          300: '#B099EC',
          400: '#8567E2',
          500: '#5936D9',
          600: '#4929BD',
          700: '#3A2099',
          800: '#2B1872',
          900: '#1D1444',
        },
        secondary: {
          DEFAULT: '#FF7A21',
          50: '#FFF3EA',
          100: '#FFE4D0',
          200: '#FFC7A1',
          300: '#FFA970',
          400: '#FF9045',
          500: '#FF7A21',
          600: '#E05E06',
        },
        dark: '#18142C',
        canvas: '#F6F6FB',
        surface: '#FFFFFF',
        line: '#E6E4F0',
        ink: {
          DEFAULT: '#1D1A2F',
          soft: '#6B6780',
        },
        success: '#149E66',
        warning: '#E59A2B',
        danger: '#E04248',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(24,20,44,0.04), 0 8px 24px -10px rgba(24,20,44,0.08)',
        pop: '0 16px 44px -10px rgba(24,20,44,0.16), 0 2px 8px -2px rgba(24,20,44,0.05)',
        nav: '0 1px 0 rgba(24,20,44,0.05), 0 6px 20px -10px rgba(24,20,44,0.08)',
        glow: '0 12px 32px -8px rgba(89,54,217,0.34)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        'fade-in': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        'slide-up': {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: 0, transform: 'scale(0.96)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
        'scale-in': 'scale-in 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
