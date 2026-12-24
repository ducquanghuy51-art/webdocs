export type CanonicalCompilerTheme = 'editorial' | 'modern' | 'blueprint' | 'chalkboard';

export interface CanonicalCompilerFrontmatter {
  readonly title: string;
  readonly theme: CanonicalCompilerTheme;
  readonly lessonNumber: string;
  readonly eyebrow: string;
  readonly subtitle: string;
  readonly courseLabel: string;
  readonly instructor: string;
  readonly durationLabel: string;
  readonly transition?: string;
}

export interface CanonicalCompilerParsed {
  readonly frontmatter: CanonicalCompilerFrontmatter;
  readonly objectives: readonly string[];
  readonly formulaLatex: string;
  readonly bodyParagraphs: readonly string[];
  readonly errors: readonly string[];
}

export const CANONICAL_COMPILER_FILENAME = 'lesson-01.mdx';

/**
 * Single source-of-truth canonical MDX sample shared by:
 * - SlideKit Compiler
 * - Remotion Compiler
 * - MDX-Book Compiler
 */
export const CANONICAL_COMPILER_SAMPLE_MDX = `---
title: "Nguyên lý Bất biến & Ứng dụng Giải thuật"
theme: "editorial"
lessonNumber: "08"
eyebrow: "Mở đầu Bài học"
subtitle: "Xây dựng lập luận chặt chẽ về tính đúng đắn, điều kiện dừng và giới hạn trạng thái của hệ rời rạc."
course: "CS204 · Toán Rời Rạc & Giải Thuật"
author: "TS. Nguyễn Minh Quân"
duration: "90 phút · 2 tiết"
transition: "directional-slide"
---

<LessonIntro
  objectives={[
    "Nhận diện đại lượng bất biến cốt lõi của bài toán rời rạc",
    "Thiết lập bộ ba điều kiện Khởi tạo — Bảo toàn — Kết thúc",
    "Kết hợp hàm đơn biến giảm ngặt để chứng minh điều kiện dừng"
  ]}
/>

---

## Định nghĩa Hình thức (Loop Invariant)

Vị từ bất biến $P(s)$ được bảo toàn qua mọi bước chuyển trạng thái hợp lệ:

$$
P(s_0) \\land \\forall k \\ge 0: \\bigl(P(s_k) \\land B(s_k) \\implies P(f(s_k))\\bigr) \\implies P(s_{\\text{final}})
$$`;

const DEFAULT_FRONTMATTER: CanonicalCompilerFrontmatter = {
  title: 'Nguyên lý Bất biến & Ứng dụng Giải thuật',
  theme: 'editorial',
  lessonNumber: '08',
  eyebrow: 'Mở đầu Bài học',
  subtitle: 'Xây dựng lập luận chặt chẽ về tính đúng đắn, điều kiện dừng và giới hạn trạng thái của hệ rời rạc.',
  courseLabel: 'CS204 · Toán Rời Rạc & Giải Thuật',
  instructor: 'TS. Nguyễn Minh Quân',
  durationLabel: '90 phút · 2 tiết',
  transition: 'directional-slide',
};

const VALID_THEMES = new Set<string>(['editorial', 'modern', 'blueprint', 'chalkboard']);

function stripQuotes(raw: string): string {
  return raw.trim().replace(/^["']|["']$/g, '');
}

/**
 * Pure TypeScript parser for canonical compiler MDX (zero Node/DOM dependencies).
 * Shared identically across SlideKit, Remotion, and MDX-Book Compilers.
 */
export function parseCanonicalCompilerMdx(source: string): CanonicalCompilerParsed {
  const errors: string[] = [];
  const fmRaw: Record<string, string> = {};
  let body = source;

  const trimmed = source.trimStart();
  if (trimmed.startsWith('---')) {
    const fmMatch = trimmed.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/);
    if (!fmMatch) {
      errors.push('Frontmatter YAML chưa đóng bằng dấu ---.');
    } else {
      body = trimmed.slice(fmMatch[0].length);
      for (const line of fmMatch[1].split(/\r?\n/)) {
        const m = line.match(/^\s*([a-zA-Z0-9_-]+)\s*:\s*(.+?)\s*$/);
        if (m) {
          fmRaw[m[1]] = stripQuotes(m[2]);
        }
      }
    }
  }

  const themeCandidate = fmRaw.theme ?? DEFAULT_FRONTMATTER.theme;
  const theme: CanonicalCompilerTheme = VALID_THEMES.has(themeCandidate)
    ? (themeCandidate as CanonicalCompilerTheme)
    : 'editorial';

  const frontmatter: CanonicalCompilerFrontmatter = {
    title: fmRaw.title || DEFAULT_FRONTMATTER.title,
    theme,
    lessonNumber: fmRaw.lessonNumber || DEFAULT_FRONTMATTER.lessonNumber,
    eyebrow: fmRaw.eyebrow || DEFAULT_FRONTMATTER.eyebrow,
    subtitle: fmRaw.subtitle || DEFAULT_FRONTMATTER.subtitle,
    courseLabel: fmRaw.course || fmRaw.courseLabel || DEFAULT_FRONTMATTER.courseLabel,
    instructor: fmRaw.author || fmRaw.instructor || DEFAULT_FRONTMATTER.instructor,
    durationLabel: fmRaw.duration || fmRaw.durationLabel || DEFAULT_FRONTMATTER.durationLabel,
    transition: fmRaw.transition || DEFAULT_FRONTMATTER.transition,
  };

  // Extract objectives={[ "...", "..." ]} from <LessonIntro ... />
  let objectives: string[] = [];
  const introTagMatch = body.match(/<LessonIntro\b[\s\S]*?\/>/);
  if (body.includes('<LessonIntro') && !introTagMatch) {
    errors.push('Thẻ <LessonIntro ... /> chưa đóng đúng cú pháp tự đóng (/>).');
  }
  if (introTagMatch) {
    const arrMatch = introTagMatch[0].match(/objectives\s*=\s*\{\s*\[([\s\S]*?)\]\s*\}/);
    if (arrMatch) {
      objectives = [...arrMatch[1].matchAll(/"([^"]+)"|'([^']+)'/g)].map(
        (m) => m[1] ?? m[2] ?? '',
      );
    }
  }
  if (objectives.length === 0) {
    objectives = [
      'Nhận diện đại lượng bất biến cốt lõi của bài toán rời rạc',
      'Thiết lập bộ ba điều kiện Khởi tạo — Bảo toàn — Kết thúc',
      'Kết hợp hàm đơn biến giảm ngặt để chứng minh điều kiện dừng',
    ];
  }

  // Extract display math $$...$$
  let formulaLatex =
    'P(s_0) \\land \\forall k \\ge 0: \\bigl(P(s_k) \\land B(s_k) \\implies P(f(s_k))\\bigr) \\implies P(s_{\\text{final}})';
  const mathMatch = body.match(/\$\$\s*([\s\S]*?)\s*\$\$/);
  if (mathMatch) {
    formulaLatex = mathMatch[1].trim();
  } else if (body.includes('$$')) {
    errors.push('Khối công thức $$ chưa được đóng.');
  }

  // Extract plain narrative lines outside frontmatter, tags, separators, headings, and math blocks
  const stripped = body
    .replace(/<LessonIntro\b[\s\S]*?\/>/g, '')
    .replace(/\$\$[\s\S]*?\$\$/g, '')
    .replace(/^---$/gm, '');
  const bodyParagraphs = stripped
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'));

  return {
    frontmatter,
    objectives,
    formulaLatex,
    bodyParagraphs,
    errors,
  };
}
