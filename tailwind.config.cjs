// --- tailwind.config.cjs ---
module.exports = {
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#02AFEF',
        secondary: '#86C2D3',
        accent: '#F1BE07',
        'accent-soft': '#F7D882',
        success: '#71A72B',
        'neutral-dark': '#1F2933',
        'neutral-gray': '#6B7280',
        'neutral-light': '#F5F7F9',
        'dark-bg': '#0F1720',
        'dark-surface': '#1A2430',
      },
      fontFamily: {
        sans: ['"Montserrat Variable"', 'ui-sans-serif', 'system-ui'],
      },
      ringColor: {
        primary: '#02AFEF',
      },
    },
  },
  plugins: [],
};
