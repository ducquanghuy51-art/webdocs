# Next.js App Router Integration Guide (`src/slide-kit/`)

Thư mục `src/slide-kit/` hoàn toàn độc lập với `src/catalog/` và sẵn sàng sao chép nguyên vẹn sang bất kỳ dự án **Next.js App Router (React 19)** nào. Dưới đây là 2 tệp tích hợp chuẩn cho Server MDX Pipeline, đồng bộ `?s=` không nháy trang và chế độ xuất PDF `?print=1`.

---

## 1. `lib/slides.ts` — Server MDX Compiler

Đọc tệp `.mdx` từ thư mục `content/decks/`, tách từng trang bằng `splitMdxSlides` và biên dịch ngay trên Server Component bằng `compileMdxDeck` (`@mdx-js/mdx` + `remark-gfm` + `remark-math` + `rehype-katex`):

```ts
import fs from 'node:fs/promises';
import path from 'node:path';
import type { ReactNode } from 'react';
import {
  compileMdxDeck,
  renderCompiledMdxSlides,
  slideMdxComponents,
  type MdxDeckFrontmatter,
} from '@/slide-kit';

export interface LoadedDeck {
  slug: string;
  frontmatter: MdxDeckFrontmatter;
  slides: ReactNode[];
}

const DECKS_DIR = path.join(process.cwd(), 'content', 'decks');

export async function loadMdxDeck(slug: string): Promise<LoadedDeck> {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, '');
  const filePath = path.join(DECKS_DIR, `${safeSlug}.mdx`);
  const rawMdx = await fs.readFile(filePath, 'utf8');

  const compiled = await compileMdxDeck(rawMdx);
  const slides = renderCompiledMdxSlides(compiled, slideMdxComponents);

  return {
    slug: safeSlug,
    frontmatter: compiled.frontmatter,
    slides,
  };
}
```

---

## 2. `app/decks/[slug]/page.tsx` — Server Route đọc `?s=` & `?print=1`

Đọc trực tiếp `searchParams` trên Server để truyền `initialSlide` và `printMode` xuống `<SlideDeck />`, tránh hoàn toàn hiện tượng nháy từ slide 1 khi mở đường dẫn chia sẻ (`?s=5`) hoặc xuất PDF (`?print=1`):

```tsx
import { SlideDeck, parsePrintParam, parseSlideParam } from '@/slide-kit';
import { loadMdxDeck } from '@/lib/slides';
import 'katex/dist/katex.min.css';

interface DeckPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ s?: string; print?: string }>;
}

export default async function DeckPage({ params, searchParams }: DeckPageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const { frontmatter, slides } = await loadMdxDeck(slug);

  const search = new URLSearchParams();
  if (query.s) search.set('s', query.s);
  if (query.print) search.set('print', query.print);

  const initialSlide = parseSlideParam(search.toString(), 's', slides.length, 0);
  const printMode = parsePrintParam(search.toString());

  return (
    <main className={printMode ? 'min-h-screen bg-white' : 'h-screen w-screen overflow-hidden bg-zinc-950'}>
      <SlideDeck
        slides={slides}
        transition={frontmatter.transition ?? 'directional-slide'}
        initialSlide={initialSlide}
        printMode={printMode}
        syncUrl={!printMode}
      />
    </main>
  );
}
```

---

## 3. Quy tắc CSS Xuất PDF chuẩn `1280px × 720px`

Sao chép đoạn sau vào `app/globals.css` để trình duyệt xuất PDF khổ ngang chính xác `1280×720` không viền trắng:

```css
@page {
  size: 1280px 720px;
  margin: 0;
}

@media print {
  html,
  body {
    margin: 0 !important;
    padding: 0 !important;
    height: auto !important;
    overflow: visible !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .slide-kit-no-print {
    display: none !important;
  }

  .slide-kit-print-page {
    width: 1280px !important;
    height: 720px !important;
    break-after: page;
    page-break-after: always;
    overflow: hidden !important;
  }
}
```
