/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Shofy brand colors (exact match from original)
        tp: {
          red:       '#821F40',
          'red-2':   '#EB3D3D',
          orange:    '#EF7F1A',
          green:     '#0BA42D',
          blue:      '#0989FF',
          dark:      '#010F1C',
          'dark-2':  '#1E2D3D',
          'dark-3':  '#29364A',
          grey:      '#55585B',
          'grey-2':  '#777B84',
          'grey-3':  '#EBEBEB',
          'grey-4':  '#F0F0F0',
          'grey-5':  '#F3F3F3',
          'grey-6':  '#F6F7F8',
          white:     '#FFFFFF',
          border:    '#E0E0E0',
          'border-2':'#D9D9D9',
          'border-3':'#EDEDED',
          'footer-bg':'#F4F4F4',
        },
      },
      fontFamily: {
        sans:    ['Roboto', 'system-ui', 'sans-serif'],
        heading: ['"Hind"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '13': '13px',
        '15': '15px',
      },
      boxShadow: {
        'card':   '0px 1px 2px rgba(161, 170, 179, 0.25)',
        'card-2': '0px 10px 30px rgba(9, 0, 94, 0.07)',
        'card-3': '0px 10px 15px rgba(9, 0, 94, 0.08)',
        'input':  '0px 1px 4px rgba(37, 73, 150, 0.15)',
      },
      container: {
        center: true,
        padding: { DEFAULT: '1rem', sm: '2rem', lg: '1rem' },
        screens: { '2xl': '1320px' },
      },
      screens: {
        xs: '480px',
        sm: '576px',
        md: '768px',
        lg: '992px',
        xl: '1200px',
        '2xl': '1400px',
      },
      animation: {
        'fade-in':     'fadeIn 0.35s ease both',
        'slide-down':  'slideDown 0.25s ease both',
        'slide-right': 'slideRight 0.3s ease both',
        'shimmer':     'shimmer 1.4s ease infinite',
        'pulse-once':  'pulseOnce 0.4s ease',
        'bounce-in':   'bounceIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
      },
      keyframes: {
        fadeIn:     { from: { opacity: '0' }, to: { opacity: '1' } },
        slideDown:  { from: { opacity: '0', transform: 'translateY(-8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideRight: { from: { opacity: '0', transform: 'translateX(-100%)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        shimmer:    { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        pulseOnce:  { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.15)' } },
        bounceIn:   { from: { opacity: '0', transform: 'scale(0.8)' }, to: { opacity: '1', transform: 'scale(1)' } },
      },
      transitionDuration: { '400': '400ms' },
      zIndex: { '60': '60', '70': '70', '80': '80', '90': '90', '100': '100' },
    },
  },
  plugins: [],
}
