import test from 'node:test';
import assert from 'node:assert/strict';
import { compileMdxDeck, parseMdxFrontmatter } from '../../../../src/lib/slide/compiler/parser/compileMdxDeck';

test('parseMdxFrontmatter extracts YAML metadata and strips frontmatter block', () => {
  const src = `---
title: "Bài giảng Giải thuật"
transition: "fade-scale"
author: 'TS. Nguyễn Minh Quân'
---

# Slide 1`;

  const { frontmatter, body } = parseMdxFrontmatter(src);
  assert.equal(frontmatter.title, 'Bài giảng Giải thuật');
  assert.equal(frontmatter.transition, 'fade-scale');
  assert.equal(frontmatter.author, 'TS. Nguyễn Minh Quân');
  assert.equal(body.trim(), '# Slide 1');
});

test('compileMdxDeck compiles multi-slide MDX with GFM, KaTeX math, code fences, and JSX components', async () => {
  const mdx = `---
title: "MDX Compiler Regression"
transition: "zoom-blur"
---

<LessonIntroEditorial title="Mở đầu" />

---

## Bảng GFM & Công thức KaTeX

$$
\\sum_{k=1}^n k = \\frac{n(n+1)}{2}
$$

| Cột A | Cột B |
| :--- | :--- |
| $O(1)$ | $O(\\log n)$ |

\`\`\`yaml
---
inside: code-block
---
\`\`\`

---

<SummaryChecklistBlueprint title="Tổng kết" />`;

  const deck = await compileMdxDeck(mdx);
  assert.equal(deck.frontmatter.title, 'MDX Compiler Regression');
  assert.equal(deck.frontmatter.transition, 'zoom-blur');
  assert.equal(deck.errors.length, 0);
  assert.equal(deck.slides.length, 3);

  assert.equal(deck.slides[0].isProseSlide, false);
  assert.equal(typeof deck.slides[0].Component, 'function');

  assert.equal(deck.slides[1].isProseSlide, true);
  assert.equal(typeof deck.slides[1].Component, 'function');

  assert.equal(deck.slides[2].isProseSlide, false);
  assert.equal(typeof deck.slides[2].Component, 'function');
});

test('compileMdxDeck isolates syntax errors per slide without crashing valid slides', async () => {
  const brokenMdx = `# Slide hợp lệ

---

<BrokenTag unclosed={`;

  const deck = await compileMdxDeck(brokenMdx);
  assert.equal(deck.slides.length, 1);
  assert.equal(deck.errors.length, 1);
  assert.equal(deck.errors[0].slideIndex, 1);
  assert.ok(deck.errors[0].message.length > 0);
});
