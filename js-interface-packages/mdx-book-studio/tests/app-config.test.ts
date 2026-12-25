// F-01 của rev-118: bản build từng chứa hai bản React nên trắng trang, còn test thì đạt vì có cấu hình riêng.
import path from "node:path";
import { createServer } from "vite";
import { expect, it } from "vitest";

import viteConfig from "../vite.config";
import vitestConfig from "../vitest.config";

it("Vite và Vitest dùng chung một cấu hình phân giải thư viện", () => {
  expect(vitestConfig.resolve).toBe(viteConfig.resolve);
});

it("ứng dụng và các gói @webdocs/* nhận cùng một bản React", async () => {
  const server = await createServer({ server: { middlewareMode: true, ws: false, watch: null }, optimizeDeps: { noDiscovery: true }, logLevel: "error" });
  try {
    const own = path.resolve("node_modules");
    const importers = ["src/main.tsx", ...["domain-visuals", "scene-renderer", "studio-shell"].map((name) => `../${name}/src/index.ts`)];
    for (const name of ["react", "react-dom"]) {
      for (const importer of importers) {
        const found = await server.environments.client.pluginContainer.resolveId(name, path.resolve(importer));
        expect(path.relative(own, found!.id.split("?")[0]), `${name} từ ${importer}`).toMatch(new RegExp(`^${name}/`));
      }
    }
  } finally {
    await server.close();
  }
});
