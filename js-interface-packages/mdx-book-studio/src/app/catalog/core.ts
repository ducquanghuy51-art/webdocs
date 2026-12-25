import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";

export const CORE_CATALOG = [
  { id: "BookStyleProvider", desc: "Cung cấp ngữ cảnh phong cách sách (editorial / modern / blueprint / chalkboard)." },
  { id: "BookTheme", desc: "Áp biến màu giấy (paper / sepia / dark) và CSS theme sách vào vùng đọc." },
  { id: "ProgressProvider", desc: "Theo dõi tiến độ hoàn thành bài học của người đọc." },
  { id: "BookCoreRendererShell", desc: `Cổng kết nối ${DOMAIN_CATALOG_METADATA.length} Core Renderers của @webdocs/domain-visuals vào trang sách.` },
];
