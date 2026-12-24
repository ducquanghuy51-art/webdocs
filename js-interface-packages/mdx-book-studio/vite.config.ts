import path from "node:path";
import { defineConfig } from "vite";
import { attachDevApi } from "./scripts/dev-api.mjs";

export default defineConfig({
  plugins: [
    {
      name: "mdx-books-dev-api",
      configureServer(server) {
        attachDevApi(server);
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    outDir: "dist-app",
    emptyOutDir: true,
  },
  server: {
    host: "0.0.0.0",
    port: 3102,
    hmr: process.env.DISABLE_HMR !== "true",
    watch: process.env.DISABLE_HMR === "true" ? null : {},
  },
});
