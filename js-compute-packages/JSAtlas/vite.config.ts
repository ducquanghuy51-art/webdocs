import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

const workspaceRoot = path.resolve(__dirname, '..');

export default defineConfig({
  plugins: [react(), tailwindcss()],
  worker: {
    format: 'es',
  },
  resolve: {
    alias: {
      'fastgeo/ir': path.resolve(workspaceRoot, 'fastgeo-ver-2/dist/ir/index.js'),
      'fastgeo/svg': path.resolve(workspaceRoot, 'fastgeo-ver-2/dist/drivers/svg/index.js'),
      'fastgeo/canvas': path.resolve(workspaceRoot, 'fastgeo-ver-2/dist/drivers/canvas/index.js'),
      'fastgeo/themes': path.resolve(workspaceRoot, 'fastgeo-ver-2/dist/themes/index.js'),
      'fastgeo/errors': path.resolve(workspaceRoot, 'fastgeo-ver-2/dist/errors/index.js'),
      'fastgeo/serialization': path.resolve(workspaceRoot, 'fastgeo-ver-2/dist/serialization/index.js'),
      'fastgeo/types': path.resolve(workspaceRoot, 'fastgeo-ver-2/dist/types/index.js'),
      fastgeo: path.resolve(workspaceRoot, 'fastgeo-ver-2/dist/index.js'),

      'fastcalc/ir': path.resolve(workspaceRoot, 'fastcalc-ver-2/dist/ir/index.js'),
      'fastcalc/svg': path.resolve(workspaceRoot, 'fastcalc-ver-2/dist/drivers/svg/index.js'),
      'fastcalc/canvas': path.resolve(workspaceRoot, 'fastcalc-ver-2/dist/drivers/canvas/index.js'),
      'fastcalc/themes': path.resolve(workspaceRoot, 'fastcalc-ver-2/dist/themes/index.js'),
      'fastcalc/errors': path.resolve(workspaceRoot, 'fastcalc-ver-2/dist/errors/index.js'),
      'fastcalc/serialization': path.resolve(workspaceRoot, 'fastcalc-ver-2/dist/serialization/index.js'),
      'fastcalc/types': path.resolve(workspaceRoot, 'fastcalc-ver-2/dist/types/index.js'),
      fastcalc: path.resolve(workspaceRoot, 'fastcalc-ver-2/dist/index.js'),

      'fastgraph/ir': path.resolve(workspaceRoot, 'fastgraph-ver-2/dist/ir/index.js'),
      'fastgraph/svg': path.resolve(workspaceRoot, 'fastgraph-ver-2/dist/drivers/svg/index.js'),
      'fastgraph/canvas': path.resolve(workspaceRoot, 'fastgraph-ver-2/dist/drivers/canvas/index.js'),
      'fastgraph/themes': path.resolve(workspaceRoot, 'fastgraph-ver-2/dist/themes/index.js'),
      'fastgraph/errors': path.resolve(workspaceRoot, 'fastgraph-ver-2/dist/errors/index.js'),
      'fastgraph/serialization': path.resolve(workspaceRoot, 'fastgraph-ver-2/dist/serialization/index.js'),
      'fastgraph/types': path.resolve(workspaceRoot, 'fastgraph-ver-2/dist/types/index.js'),
      fastgraph: path.resolve(workspaceRoot, 'fastgraph-ver-2/dist/index.js'),

      'faststats/ir': path.resolve(workspaceRoot, 'faststats-ver-2/dist/ir/index.js'),
      'faststats/svg': path.resolve(workspaceRoot, 'faststats-ver-2/dist/drivers/svg/index.js'),
      'faststats/canvas': path.resolve(workspaceRoot, 'faststats-ver-2/dist/drivers/canvas/index.js'),
      'faststats/themes': path.resolve(workspaceRoot, 'faststats-ver-2/dist/themes/index.js'),
      'faststats/errors': path.resolve(workspaceRoot, 'faststats-ver-2/dist/errors/index.js'),
      'faststats/serialization': path.resolve(workspaceRoot, 'faststats-ver-2/dist/serialization/index.js'),
      'faststats/types': path.resolve(workspaceRoot, 'faststats-ver-2/dist/types/index.js'),
      faststats: path.resolve(workspaceRoot, 'faststats-ver-2/dist/index.js'),
    },
  },
});
