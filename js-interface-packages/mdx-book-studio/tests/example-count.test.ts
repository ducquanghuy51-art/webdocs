import { expect, it } from "vitest";

import { exampleCountTag } from "../scripts/dev-api.mjs";

it("trang khai sẵn đúng số sách mẫu, trước khi tải thư viện", () => {
  expect(exampleCountTag().attrs.content).toBe("7");
});
