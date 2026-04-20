export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        mundial: {
          green: '#2D6A4F',
          darkGreen: '#1B4332',
          gold: '#E9C46A',
          darkGold: '#D4A843',
          navy: '#023047',
          cream: '#FEFAE0',
          red: '#D62828',
          light: '#F8F9FA',
        },
      },
      fontFamily: {
        heading: ['"Oswald"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
