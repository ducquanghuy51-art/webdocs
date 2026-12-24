import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig } from 'vite';

const workspaceRoot = path.resolve(__dirname, '..');

export default defineConfig({
  plugins: [react(), tailwindcss()],
  worker: {
    format: 'es',
    rollupOptions: {
      output: {
        // Tách mã tính toán theo module nguồn để mỗi chunk của sandbox nằm trong ngân sách.
        manualChunks: (id) => {
          const match = /\/(fastcalc|fastgeo)\/dist\/(compute|core)\/([\w-]+)\.js$/.exec(id);
          return match ? `${match[1]}-${match[2]}-${match[3]}` : undefined;
        },
      },
    },
  },
  build: {
    manifest: true,
    rollupOptions: {
      output: {
        // Mỗi phần catalog sinh ra là một chunk riêng (xem sync-js-libraries.mjs).
        manualChunks: (id) => /\/data\/libraries\/([\w-]+-part\d+)\.ts$/.exec(id)?.[1],
      },
    },
  },
  resolve: {
    alias: {
      'fastgeo/ir': path.resolve(workspaceRoot, 'fastgeo/dist/ir/index.js'),
      'fastgeo/svg': path.resolve(workspaceRoot, 'fastgeo/dist/drivers/svg/index.js'),
      'fastgeo/canvas': path.resolve(workspaceRoot, 'fastgeo/dist/drivers/canvas/index.js'),
      'fastgeo/themes': path.resolve(workspaceRoot, 'fastgeo/dist/themes/index.js'),
      'fastgeo/errors': path.resolve(workspaceRoot, 'fastgeo/dist/errors/index.js'),
      'fastgeo/serialization': path.resolve(workspaceRoot, 'fastgeo/dist/serialization/index.js'),
      'fastgeo/types': path.resolve(workspaceRoot, 'fastgeo/dist/types/index.js'),
      fastgeo: path.resolve(workspaceRoot, 'fastgeo/dist/index.js'),

      'fastcalc/ir': path.resolve(workspaceRoot, 'fastcalc/dist/ir/index.js'),
      'fastcalc/svg': path.resolve(workspaceRoot, 'fastcalc/dist/drivers/svg/index.js'),
      'fastcalc/canvas': path.resolve(workspaceRoot, 'fastcalc/dist/drivers/canvas/index.js'),
      'fastcalc/themes': path.resolve(workspaceRoot, 'fastcalc/dist/themes/index.js'),
      'fastcalc/errors': path.resolve(workspaceRoot, 'fastcalc/dist/errors/index.js'),
      'fastcalc/serialization': path.resolve(workspaceRoot, 'fastcalc/dist/serialization/index.js'),
      'fastcalc/types': path.resolve(workspaceRoot, 'fastcalc/dist/types/index.js'),
      fastcalc: path.resolve(workspaceRoot, 'fastcalc/dist/index.js'),

      'fastgraph/ir': path.resolve(workspaceRoot, 'fastgraph/dist/ir/index.js'),
      'fastgraph/svg': path.resolve(workspaceRoot, 'fastgraph/dist/drivers/svg/index.js'),
      'fastgraph/canvas': path.resolve(workspaceRoot, 'fastgraph/dist/drivers/canvas/index.js'),
      'fastgraph/themes': path.resolve(workspaceRoot, 'fastgraph/dist/themes/index.js'),
      'fastgraph/errors': path.resolve(workspaceRoot, 'fastgraph/dist/errors/index.js'),
      'fastgraph/serialization': path.resolve(workspaceRoot, 'fastgraph/dist/serialization/index.js'),
      'fastgraph/types': path.resolve(workspaceRoot, 'fastgraph/dist/types/index.js'),
      fastgraph: path.resolve(workspaceRoot, 'fastgraph/dist/index.js'),

      'faststats/ir': path.resolve(workspaceRoot, 'faststats/dist/ir/index.js'),
      'faststats/svg': path.resolve(workspaceRoot, 'faststats/dist/drivers/svg/index.js'),
      'faststats/canvas': path.resolve(workspaceRoot, 'faststats/dist/drivers/canvas/index.js'),
      'faststats/themes': path.resolve(workspaceRoot, 'faststats/dist/themes/index.js'),
      'faststats/errors': path.resolve(workspaceRoot, 'faststats/dist/errors/index.js'),
      'faststats/serialization': path.resolve(workspaceRoot, 'faststats/dist/serialization/index.js'),
      'faststats/types': path.resolve(workspaceRoot, 'faststats/dist/types/index.js'),
      faststats: path.resolve(workspaceRoot, 'faststats/dist/index.js'),

      'fastmechanicdynamics/ir': path.resolve(workspaceRoot, 'fastmechanicdynamics/dist/ir/index.js'),
      'fastmechanicdynamics/svg': path.resolve(workspaceRoot, 'fastmechanicdynamics/dist/drivers/svg/index.js'),
      'fastmechanicdynamics/canvas': path.resolve(workspaceRoot, 'fastmechanicdynamics/dist/drivers/canvas/index.js'),
      'fastmechanicdynamics/themes': path.resolve(workspaceRoot, 'fastmechanicdynamics/dist/themes/index.js'),
      'fastmechanicdynamics/errors': path.resolve(workspaceRoot, 'fastmechanicdynamics/dist/errors/index.js'),
      'fastmechanicdynamics/serialization': path.resolve(workspaceRoot, 'fastmechanicdynamics/dist/serialization/index.js'),
      'fastmechanicdynamics/types': path.resolve(workspaceRoot, 'fastmechanicdynamics/dist/types/index.js'),
      fastmechanicdynamics: path.resolve(workspaceRoot, 'fastmechanicdynamics/dist/index.js'),

      'fastthermodynamics/ir': path.resolve(workspaceRoot, 'fastthermodynamics/dist/ir/index.js'),
      'fastthermodynamics/svg': path.resolve(workspaceRoot, 'fastthermodynamics/dist/drivers/svg/index.js'),
      'fastthermodynamics/canvas': path.resolve(workspaceRoot, 'fastthermodynamics/dist/drivers/canvas/index.js'),
      'fastthermodynamics/themes': path.resolve(workspaceRoot, 'fastthermodynamics/dist/themes/index.js'),
      'fastthermodynamics/errors': path.resolve(workspaceRoot, 'fastthermodynamics/dist/errors/index.js'),
      'fastthermodynamics/serialization': path.resolve(workspaceRoot, 'fastthermodynamics/dist/serialization/index.js'),
      'fastthermodynamics/types': path.resolve(workspaceRoot, 'fastthermodynamics/dist/types/index.js'),
      fastthermodynamics: path.resolve(workspaceRoot, 'fastthermodynamics/dist/index.js'),

      'fastelectromagnetics/ir': path.resolve(workspaceRoot, 'fastelectromagnetics/dist/ir/index.js'),
      'fastelectromagnetics/svg': path.resolve(workspaceRoot, 'fastelectromagnetics/dist/drivers/svg/index.js'),
      'fastelectromagnetics/canvas': path.resolve(workspaceRoot, 'fastelectromagnetics/dist/drivers/canvas/index.js'),
      'fastelectromagnetics/themes': path.resolve(workspaceRoot, 'fastelectromagnetics/dist/themes/index.js'),
      'fastelectromagnetics/errors': path.resolve(workspaceRoot, 'fastelectromagnetics/dist/errors/index.js'),
      'fastelectromagnetics/serialization': path.resolve(workspaceRoot, 'fastelectromagnetics/dist/serialization/index.js'),
      'fastelectromagnetics/types': path.resolve(workspaceRoot, 'fastelectromagnetics/dist/types/index.js'),
      fastelectromagnetics: path.resolve(workspaceRoot, 'fastelectromagnetics/dist/index.js'),
      'fastnuclearquantum/ir': path.resolve(workspaceRoot, 'fastnuclearquantum/dist/ir/index.js'),
      'fastnuclearquantum/svg': path.resolve(workspaceRoot, 'fastnuclearquantum/dist/drivers/svg/index.js'),
      'fastnuclearquantum/canvas': path.resolve(workspaceRoot, 'fastnuclearquantum/dist/drivers/canvas/index.js'),
      'fastnuclearquantum/themes': path.resolve(workspaceRoot, 'fastnuclearquantum/dist/themes/index.js'),
      'fastnuclearquantum/errors': path.resolve(workspaceRoot, 'fastnuclearquantum/dist/errors/index.js'),
      'fastnuclearquantum/serialization': path.resolve(workspaceRoot, 'fastnuclearquantum/dist/serialization/index.js'),
      'fastnuclearquantum/types': path.resolve(workspaceRoot, 'fastnuclearquantum/dist/types/index.js'),
      fastnuclearquantum: path.resolve(workspaceRoot, 'fastnuclearquantum/dist/index.js'),

      'fastgeneralchemistry/ir': path.resolve(workspaceRoot, 'fastgeneralchemistry/dist/ir/index.js'),
      'fastgeneralchemistry/svg': path.resolve(workspaceRoot, 'fastgeneralchemistry/dist/drivers/svg/index.js'),
      'fastgeneralchemistry/canvas': path.resolve(workspaceRoot, 'fastgeneralchemistry/dist/drivers/canvas/index.js'),
      'fastgeneralchemistry/themes': path.resolve(workspaceRoot, 'fastgeneralchemistry/dist/themes/index.js'),
      'fastgeneralchemistry/errors': path.resolve(workspaceRoot, 'fastgeneralchemistry/dist/errors/index.js'),
      'fastgeneralchemistry/serialization': path.resolve(workspaceRoot, 'fastgeneralchemistry/dist/serialization/index.js'),
      'fastgeneralchemistry/types': path.resolve(workspaceRoot, 'fastgeneralchemistry/dist/types/index.js'),
      fastgeneralchemistry: path.resolve(workspaceRoot, 'fastgeneralchemistry/dist/index.js'),

      'fastinorganicchemistry/ir': path.resolve(workspaceRoot, 'fastinorganicchemistry/dist/ir/index.js'),
      'fastinorganicchemistry/svg': path.resolve(workspaceRoot, 'fastinorganicchemistry/dist/drivers/svg/index.js'),
      'fastinorganicchemistry/canvas': path.resolve(workspaceRoot, 'fastinorganicchemistry/dist/drivers/canvas/index.js'),
      'fastinorganicchemistry/themes': path.resolve(workspaceRoot, 'fastinorganicchemistry/dist/themes/index.js'),
      'fastinorganicchemistry/errors': path.resolve(workspaceRoot, 'fastinorganicchemistry/dist/errors/index.js'),
      'fastinorganicchemistry/serialization': path.resolve(workspaceRoot, 'fastinorganicchemistry/dist/serialization/index.js'),
      'fastinorganicchemistry/types': path.resolve(workspaceRoot, 'fastinorganicchemistry/dist/types/index.js'),
      fastinorganicchemistry: path.resolve(workspaceRoot, 'fastinorganicchemistry/dist/index.js'),

      'fastorganicchemistry/ir': path.resolve(workspaceRoot, 'fastorganicchemistry/dist/ir/index.js'),
      'fastorganicchemistry/svg': path.resolve(workspaceRoot, 'fastorganicchemistry/dist/drivers/svg/index.js'),
      'fastorganicchemistry/canvas': path.resolve(workspaceRoot, 'fastorganicchemistry/dist/drivers/canvas/index.js'),
      'fastorganicchemistry/themes': path.resolve(workspaceRoot, 'fastorganicchemistry/dist/themes/index.js'),
      'fastorganicchemistry/errors': path.resolve(workspaceRoot, 'fastorganicchemistry/dist/errors/index.js'),
      'fastorganicchemistry/serialization': path.resolve(workspaceRoot, 'fastorganicchemistry/dist/serialization/index.js'),
      'fastorganicchemistry/types': path.resolve(workspaceRoot, 'fastorganicchemistry/dist/types/index.js'),
      fastorganicchemistry: path.resolve(workspaceRoot, 'fastorganicchemistry/dist/index.js'),

      'fastappliedchemistry/ir': path.resolve(workspaceRoot, 'fastappliedchemistry/dist/ir/index.js'),
      'fastappliedchemistry/svg': path.resolve(workspaceRoot, 'fastappliedchemistry/dist/drivers/svg/index.js'),
      'fastappliedchemistry/canvas': path.resolve(workspaceRoot, 'fastappliedchemistry/dist/drivers/canvas/index.js'),
      'fastappliedchemistry/themes': path.resolve(workspaceRoot, 'fastappliedchemistry/dist/themes/index.js'),
      'fastappliedchemistry/errors': path.resolve(workspaceRoot, 'fastappliedchemistry/dist/errors/index.js'),
      'fastappliedchemistry/serialization': path.resolve(workspaceRoot, 'fastappliedchemistry/dist/serialization/index.js'),
      'fastappliedchemistry/types': path.resolve(workspaceRoot, 'fastappliedchemistry/dist/types/index.js'),
      fastappliedchemistry: path.resolve(workspaceRoot, 'fastappliedchemistry/dist/index.js'),
    },
  },
});
