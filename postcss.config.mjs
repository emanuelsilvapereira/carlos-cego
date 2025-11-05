// postcss.config.mjs

const config = {
  plugins: {
    // 1. O nome que o seu Next.js está pedindo
    '@tailwindcss/postcss': {}, 

    // 2. O autoprefixer que ainda precisamos
    'autoprefixer': {},
  },
};

export default config;