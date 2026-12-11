/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand & Accent (following design.md — light green/blue system)
        primary: '#27834F',
        'on-primary': '#FFFFFF',
        'primary-strong': '#216B43',
        'primary-active': '#195B38',
        green: '#79C995',
        'green-soft': '#E1F4E7',
        'green-mist': '#F1FAF4',
        secondary: '#3275B3',
        'secondary-strong': '#245D91',
        'on-secondary': '#FFFFFF',
        blue: '#78B8E7',
        'blue-soft': '#E8F3FC',
        'blue-mist': '#F3F8FD',

        // Surface
        canvas: '#F8FBFA',
        surface: '#FFFFFF',
        'surface-tint': '#F0F7F6',
        'footer-surface': '#EAF5F2',
        'footer-raised': '#DDEEEA',
        'overlay-dark': '#173C3A',
        'overlay-raised': '#26524F',

        // Text & Borders
        ink: '#20352F',
        'ink-secondary': '#4D6565',
        'on-dark': '#F4FBFA',
        fog: '#C1DEDA',
        slate: '#526B73',
        border: '#DCE8E5',
        'border-strong': '#B3CCC6',
        'control-border': '#708A86',
        focus: '#27834F',

        // States
        error: '#B3261E',
        'error-soft': '#FDECEA',
        success: '#216B43',
        'success-soft': '#E6F4EC',
        info: '#245D91',
        'info-soft': '#E8F3FC',
        warning: '#78530E',
        'warning-soft': '#FFF5DE',
      },
      fontFamily: {
        sans: ['Noto Sans Devanagari', 'Inter', 'sans-serif'],
      },
      fontSize: {
        // Following design.md typography scale (weights 400/500/600 only)
        'display': ['52px', { lineHeight: '1.4', fontWeight: '600' }],
        'stat': ['60px', { lineHeight: '1.35', fontWeight: '600' }],
        'heading-1': ['42px', { lineHeight: '1.4', fontWeight: '600' }],
        'heading-2': ['28px', { lineHeight: '1.45', fontWeight: '600' }],
        'lead': ['24px', { lineHeight: '1.65', fontWeight: '400' }],
        'body-lg': ['18px', { lineHeight: '1.7', fontWeight: '400' }],
        'body': ['17px', { lineHeight: '1.7', fontWeight: '400' }],
        'ui': ['16px', { lineHeight: '1.5', fontWeight: '500' }],
        'ui-sm': ['14px', { lineHeight: '1.5', fontWeight: '500' }],
        'eyebrow': ['14px', { lineHeight: '1.5', fontWeight: '600' }],
        'legal': ['14px', { lineHeight: '1.65', fontWeight: '400' }],
      },
      borderRadius: {
        'none': '0',
        'xs': '4px',
        'sm': '8px',
        DEFAULT: '12px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'pill': '40px',
        'full': '9999px',
      },
      spacing: {
        'xs': '8px',
        'sm': '12px',
        'md': '16px',
        'lg': '20px',
        'xl': '24px',
        'xxl': '32px',
        'huge': '40px',
        'section': '80px',
        'section-lg': '128px',
      },
      minHeight: {
        // Following design.md component heights as minimums
        'button': '44px',
        'button-sm': '32px',
        'button-normal': '40px',
        'input': '48px',
        'nav': '72px',
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgb(32 53 47 / 0.1), 0 1px 2px -1px rgb(32 53 47 / 0.1)',
        'lifted': '0 4px 6px -1px rgb(32 53 47 / 0.1), 0 2px 4px -2px rgb(32 53 47 / 0.1)',
      },
    },
  },
  plugins: [
    // Add color-scheme support for form controls
    function({ addBase }) {
      addBase({
        ':root': {
          'color-scheme': 'light',
        },
      });
    },
  ],
}
