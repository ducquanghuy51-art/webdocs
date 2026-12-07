import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: [
        {
          find: '@',
          replacement: path.resolve(__dirname, '.'),
        },
        {
          find: '@lib/core/katex.css',
          replacement: path.resolve(__dirname, 'src/libs/core/katex.css'),
        },
        {
          find: /^@lib\/core\/(kernel|runtime|timeline|stage|surfaces|typography|motion|effects)$/,
          replacement: path.resolve(__dirname, 'src/libs/core/$1/index.ts'),
        },
        {
          find: /^@lib\/([^/]+)$/,
          replacement: path.resolve(__dirname, 'src/libs/$1/index.ts'),
        },
        {
          find: /^fast(calc|geo|graph|stats)\/ir$/,
          replacement: path.resolve(__dirname, '../../js-compute-packages/fast$1-ver-2/dist/ir/index.js'),
        },
        {
          find: /^fast(calc|geo|graph|stats)\/(svg|canvas)$/,
          replacement: path.resolve(__dirname, '../../js-compute-packages/fast$1-ver-2/dist/drivers/$2/index.js'),
        },
        {
          find: /^fast(calc|geo|graph|stats)\/(themes|errors|serialization|types)$/,
          replacement: path.resolve(__dirname, '../../js-compute-packages/fast$1-ver-2/dist/$2/index.js'),
        },
        {
          find: /^fast(calc|geo|graph|stats)$/,
          replacement: path.resolve(__dirname, '../../js-compute-packages/fast$1-ver-2/dist/index.js'),
        },
      ],
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
