import path from "node:path";
import { defineConfig } from "vite";
import { attachDevApi, attachPreviewApi, exampleCountTag } from "./scripts/dev-api.mjs";

export default defineConfig({
  plugins: [
    {
      name: "mdx-books-library-api",
      transformIndexHtml: () => [exampleCountTag()],
      configureServer(server) {
        attachDevApi(server);
      },
      configurePreviewServer(server) {
        attachPreviewApi(server);
      },
    },
  ],
  // vitest.config.ts dùng lại nguyên khối này, để test phân giải thư viện giống hệt bản build.
  resolve: {
    // Các gói @webdocs/* là liên kết và có node_modules riêng: không gộp thì trang chạy hai bản React và trắng trang.
    dedupe: ["react", "react-dom"],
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
