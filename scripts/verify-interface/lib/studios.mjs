/** Ba studio và chỗ đặt dữ liệu của chúng. Đổi tên hằng dữ liệu trong studio thì chỉ sửa bảng này. */
export const PACKAGES_DIR = 'js-interface-packages';
export const SHARED_PACKAGES = ['scene-renderer', 'domain-visuals', 'studio-shell'];

/**
 * `data` là tên hằng được export; bộ kiểm tự tìm tệp khai báo nó dưới `src/`.
 * `slot` là ngăn đặc thù của studio, `examples` là nhóm ví dụ của studio.
 */
export const STUDIOS = [
  {
    medium: 'video',
    dir: 'remotion-studio',
    slot: 'video',
    shellId: 'remotion',
    examples: 'videos',
    data: { templates: 'VIDEO_TEMPLATE_REGISTRY', catalog: 'SHOWCASE_ITEMS' },
    catalogName: (item) => item.name,
    isPrimitive: (item) => item.libraryId === 'primitives',
    srcEntries: ['Root.tsx', 'index.ts'],
  },
  {
    medium: 'slide',
    dir: 'slidekit-studio',
    slot: 'slide',
    shellId: 'slidekit',
    examples: 'decks',
    data: { templates: 'SLIDE_TEMPLATE_REGISTRY', catalog: 'PRIMITIVE_REGISTRY' },
    catalogName: (item) => item.componentName,
    isPrimitive: () => true,
    srcEntries: [],
  },
  {
    medium: 'book',
    dir: 'mdx-book-studio',
    slot: 'book',
    shellId: 'mdxbook',
    examples: 'books',
    data: { templates: 'BOOK_TEMPLATE_REGISTRY', catalog: 'PRIMITIVE_CATALOG' },
    catalogName: (item) => item.id,
    isPrimitive: () => true,
    srcEntries: ['schema', 'server'],
  },
];

/** Sáu ngăn của `src/lib`, từ thấp tới cao: ngăn thấp không được import ngăn cao (guide-004, mục 3). */
export const LAYERS = ['core', 'layouts', 'primitives', 'domains', 'compute'];

/** Cỡ chữ nhỏ nhất (nhãn hình) của từng studio, px ở kích thước thiết kế (guide-008, mục 4.4). */
export const MIN_LABEL_PX = { video: 16, slide: 12, book: 11 };

/** Số mục đã duyệt trong guide-008; thêm hình hay template phải qua quy trình rồi mới sửa số ở đây. */
export const APPROVED_COUNTS = { domains: 48, templates: 28, primitives: 18, layouts: 5 };
