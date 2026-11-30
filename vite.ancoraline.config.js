import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { renderHead, renderLanding } from './ancoraline/src/landing.jsx';

export default defineConfig({
  root: fileURLToPath(new URL('./ancoraline/', import.meta.url)),
  build: { outDir: '../dist-ancoraline', emptyOutDir: true },
  plugins: [
    {
      name: 'ancora-line-html',
      transformIndexHtml(html) {
        return html
          .replace('<!-- line-head -->', () => renderHead())
          .replace('<!-- line-body -->', () => renderLanding());
      },
    },
  ],
});
