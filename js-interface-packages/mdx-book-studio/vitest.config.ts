// Nhiều test chạy lệnh mdx-books qua tiến trình con (mỗi lần vài giây); khi chạy song song cần thời hạn rộng.
import { defineConfig } from "vitest/config";

import viteConfig from "./vite.config.ts";

// MDX_BOOKS_NO_CACHE: bộ nhớ hình và mô phỏng trên đĩa (src/lib/compute/runtime/disk-cache.ts) tắt trong test, để test luôn thấy kết quả
// chạy thật. Test của chính bộ nhớ đó (tests/disk-cache.test.ts) tự bật lại.
export default defineConfig({
  resolve: viteConfig.resolve,
  test: { testTimeout: 60_000, hookTimeout: 60_000, env: { MDX_BOOKS_NO_CACHE: "1" } },
});
