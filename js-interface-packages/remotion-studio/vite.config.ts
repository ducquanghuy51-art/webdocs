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
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: [
        {
          find: '@',
          replacement: path.resolve(import.meta.dirname, '.'),
        },
        {
          find: '@lib/core/katex.css',
          replacement: path.resolve(import.meta.dirname, 'src/lib/core/katex.css'),
        },
        {
          find: /^@lib\/core\/(tokens|utils|runtime|timeline|motion|types)$/,
          replacement: path.resolve(import.meta.dirname, 'src/lib/core/$1/index.ts'),
        },
        {
          find: '@lib/core',
          replacement: path.resolve(import.meta.dirname, 'src/lib/core/index.ts'),
        },
        {
          find: '@lib/primitives',
          replacement: path.resolve(import.meta.dirname, 'src/lib/primitives/index.ts'),
        },
        {
          find: '@lib/video',
          replacement: path.resolve(import.meta.dirname, 'src/lib/video/index.ts'),
        },
        {
          find: '@lib/general',
          replacement: path.resolve(import.meta.dirname, 'src/lib/layouts/index.ts'),
        },
        {
          find: /^@lib\/(math|physics|chemistry|charts|code)$/,
          replacement: path.resolve(import.meta.dirname, 'src/lib/domains/$1/index.ts'),
        },
        {
          find: /^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum|generalchemistry|inorganicchemistry|organicchemistry|appliedchemistry)\/ir$/,
          replacement: path.resolve(import.meta.dirname, '../../js-compute-packages/fast$1/dist/ir/index.js'),
        },
        {
          find: /^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum|generalchemistry|inorganicchemistry|organicchemistry|appliedchemistry)\/(svg|canvas)$/,
          replacement: path.resolve(import.meta.dirname, '../../js-compute-packages/fast$1/dist/drivers/$2/index.js'),
        },
        {
          find: /^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum|generalchemistry|inorganicchemistry|organicchemistry|appliedchemistry)\/(themes|errors|serialization|types)$/,
          replacement: path.resolve(import.meta.dirname, '../../js-compute-packages/fast$1/dist/$2/index.js'),
        },
        {
          find: /^fast(calc|geo|graph|stats|mechanicdynamics|thermodynamics|electromagnetics|nuclearquantum|generalchemistry|inorganicchemistry|organicchemistry|appliedchemistry)$/,
          replacement: path.resolve(import.meta.dirname, '../../js-compute-packages/fast$1/dist/index.js'),
        },
      ],
    },
    server: {
      host: '0.0.0.0',
      port: 3100,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
