import forms from '@tailwindcss/forms';

// AICSM design tokens: colors, spacing, type and radius used on every page.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'primary': '#0B2A6B',
        'on-primary': '#FFFFFF',
        'secondary': '#1D5FD1',
        'on-secondary': '#FFFFFF',
        'tertiary': '#1B7A3D',
        'tertiary-hover': '#14602F',
        'on-tertiary': '#FFFFFF',
        'neutral': '#F6F8FC',
        'surface': '#FFFFFF',
        'surface-tint': '#E8EFFC',
        'on-surface': '#16213A',
        'on-surface-muted': '#51607A',
        'on-primary-muted': '#C9D6F2',
        'border': '#D8E0EC',
        'border-input': '#7C8AA3',
        'officer': '#B3202A',
        'error': '#B3261E',
        'notice': '#FFF4DB',
        'on-notice': '#5C3D00',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'full': '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        'section': '96px',
      },
      fontFamily: {
        'headline': ['"Poppins"', 'sans-serif'],
        'body': ['"Inter"', 'sans-serif'],
        'label': ['"Inter"', 'sans-serif'],
      },
      // The only text sizes of the website. Headings grow smoothly from phone to computer.
      fontSize: {
        'headline-xl': ['clamp(32px, 25px + 1.85vw, 60px)', { lineHeight: '1.22', fontWeight: '400' }], // page title
        'headline-lg': ['clamp(26px, 23.5px + 0.65vw, 36px)', { lineHeight: '1.25', fontWeight: '600' }], // section heading
        'headline-md': ['clamp(22px, 20.5px + 0.5vw, 30px)', { lineHeight: '1.3', fontWeight: '600' }], // big numbers
        'headline-sm': ['clamp(17px, 16.2px + 0.2vw, 20px)', { lineHeight: '1.4', fontWeight: '600' }], // card and small headings
        'body-lg': ['clamp(17px, 16.6px + 0.1vw, 18px)', { lineHeight: '1.6', fontWeight: '400' }], // opening line of a page
        'body-md': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        'label-lg': ['16px', { lineHeight: '1.2', fontWeight: '600' }],
        'label-md': ['14px', { lineHeight: '1.3', fontWeight: '600' }],
      },
      boxShadow: { card: '0 8px 24px rgba(11,42,107,0.10)' },
      transitionDuration: {
        'hover': '150ms',
      },
      transitionTimingFunction: {
        'hover': 'ease-out',
      },
    },
  },
  plugins: [forms],
};
