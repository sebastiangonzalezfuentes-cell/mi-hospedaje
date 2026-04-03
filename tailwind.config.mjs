/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#2C5F2E',    // verde bosque
        secondary: '#97BC62',  // verde claro
        accent: '#F4A261',     // naranja cálido
        dark: '#1a1a1a',
        cream: '#FDF6EC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
