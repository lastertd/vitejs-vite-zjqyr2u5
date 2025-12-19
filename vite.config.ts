import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import { dirname, resolve } from 'node:path';

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    // Optimize build for prod
    'process.env.NODE_ENV': `"${process.env.NODE_ENV}"`,
    __VUE_I18N_FULL_INSTALL__: false,
    __VUE_I18N_LEGACY_API__: false,
    __INTLIFY_PROD_DEVTOOLS__: false,
  },
  resolve: {
    alias: {
      'vue-i18n': 'vue-i18n/dist/vue-i18n.runtime.esm-bundler.js',
    },
  },
  plugins: [
    vue(),
    VueI18nPlugin({
      // locale resource pre-compile option
      include: resolve(
        dirname(fileURLToPath(import.meta.url)),
        './frontend/locales/**'
      ),
      fullInstall: false,
    }),
  ],
});
