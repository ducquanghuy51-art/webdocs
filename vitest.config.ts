// Nhiều test chạy lệnh mdx-books qua tiến trình con (mỗi lần vài giây); khi chạy song song cần thời hạn rộng.
import { defineConfig } from "vitest/config";

export default defineConfig({ test: { testTimeout: 60_000, hookTimeout: 60_000 } });
