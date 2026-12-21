import image from '@astrojs/image';
import tailwind from '@astrojs/tailwind';
import compress from 'astro-compress';
import { defineConfig } from 'astro/config';
import { visualizer } from 'rollup-plugin-visualizer';

// https://astro.build/config
export default defineConfig({
  // @astrojs/image 0.17 joins file URLs with Windows path separators when caching.
  integrations: [
    tailwind(),
    image(process.platform === 'win32' ? { cacheDir: false } : {}),
    compress(),
    {
      name: 'pdf-preview',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev') {
            injectRoute({ pattern: '/pdf', entryPoint: './src/pdf/preview.astro' });
          }
        },
      },
    },
  ],
  vite: {
    plugins: [visualizer()],
    resolve: {
      alias: {
        'date-fns/locale': 'date-fns/locale/index.js',
      },
    },
  },
});
