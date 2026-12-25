// Lựa chọn của nút "Giao diện" ở web xem trước. Dùng được ở cả máy chủ và trình duyệt.
// Lựa chọn ghi cả vào cookie để máy chủ dựng đúng giao diện ngay từ đầu, không hiện giao diện của
// sách rồi mới đổi.

export const DESIGNS = [
  { id: "book", label: "Theo sách" },
  { id: "editorial", label: "editorial" },
  { id: "modern", label: "modern" },
  { id: "blueprint", label: "blueprint" },
  { id: "chalkboard", label: "chalkboard" },
] as const;

export type DesignChoice = (typeof DESIGNS)[number]["id"];

export const DESIGN_KEY = "mdx-books.demo-design";
export const DESIGN_COOKIE = "mdx-demo-design";

export const isDesignChoice = (value: unknown): value is DesignChoice => DESIGNS.some((item) => item.id === value);

/** Giá trị lạ coi là theo sách. */
export const parseDesign = (value: unknown): DesignChoice => (isDesignChoice(value) ? value : "book");

export const designCookie = (design: DesignChoice) =>
  `${DESIGN_COOKIE}=${design}; path=/; max-age=31536000; samesite=lax`;

/** Lấy lựa chọn từ chuỗi cookie kiểu `document.cookie`; không có hoặc lạ thì trả `undefined`. */
export function designFromCookies(cookies: string): DesignChoice | undefined {
  for (const part of cookies.split(";")) {
    const [name, value] = part.trim().split("=");
    if (name === DESIGN_COOKIE) return isDesignChoice(value) ? value : undefined;
  }
  return undefined;
}
