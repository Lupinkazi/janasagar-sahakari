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
        // Brand & Accent (following DESIGN.md)
        primary: '#087F8B',           // JanaSagar cyan
        'on-primary': '#FFFFFF',
        'primary-strong': '#066873',   // darker cyan for hover
        cyan: '#11A8B5',               // supporting cyan
        'cyan-soft': '#DDF4F5',        // soft cyan surface
        'cyan-mist': '#F0FAFA',        // very light cyan
        secondary: '#E97817',          // JanaSagar orange
        'secondary-strong': '#A94F08', // accessible orange
        'on-secondary': '#18343B',
        'orange-soft': '#FFF0E3',      // soft orange surface
        
        // Surface
        canvas: '#F8FBFC',
        surface: '#FFFFFF',
        'surface-tint': '#F2F8F9',
        'deep-teal': '#12343B',
        'deep-teal-raised': '#1B454D',
        
        // Text & Borders
        ink: '#18343B',                // primary text
        'ink-secondary': '#526D74',    // secondary text
        'on-dark': '#F2F8F8',
        fog: '#B8C9CC',
        slate: '#5A7077',              // 5.2:1 contrast - corrected from design
        border: '#DCE8EA',
        'border-strong': '#B9CDD1',
        focus: '#087F8B',
        
        // States
        error: '#B3261E',              // 6.5:1 contrast
        'error-soft': '#FDECEA',
        success: '#0F6B3A',            // 6.6:1 contrast
        'success-soft': '#E6F4EC',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'sans-serif'],
      },
      fontSize: {
        // Following DESIGN.md typography scale
        'display': ['52px', { lineHeight: '1.3', fontWeight: '500' }],
        'stat': ['60px', { lineHeight: '1.1', fontWeight: '500' }],
        'heading-1': ['42px', { lineHeight: '1.3', fontWeight: '500' }],
        'heading-2': ['28px', { lineHeight: '1.3', fontWeight: '500' }],
        'lead': ['24px', { lineHeight: '1.5', fontWeight: '400' }],
        'body-lg': ['18px', { lineHeight: '1.5', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '1.55', fontWeight: '400' }],
        'ui': ['16px', { lineHeight: '1.3', fontWeight: '500' }],
        'ui-sm': ['14px', { lineHeight: '1.3', fontWeight: '500' }],
        'eyebrow': ['13px', { lineHeight: '1.2', fontWeight: '600', letterSpacing: '0.6px' }],
        'legal': ['12px', { lineHeight: '1.5', fontWeight: '400' }],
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
        // Following DESIGN.md component heights as minimums
        'button': '44px',
        'button-sm': '32px',
        'button-normal': '40px',
        'input': '48px',
        'nav': '72px',
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgb(24 52 59 / 0.1), 0 1px 2px -1px rgb(24 52 59 / 0.1)',
        'lifted': '0 4px 6px -1px rgb(24 52 59 / 0.1), 0 2px 4px -2px rgb(24 52 59 / 0.1)',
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
