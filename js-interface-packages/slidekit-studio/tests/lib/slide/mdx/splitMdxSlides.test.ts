import test from 'node:test';
import assert from 'node:assert/strict';
import { splitMdxSlides } from '../../../../src/lib/slide/compiler/parser/splitMdxSlides';

test('splits standard MDX slides separated by ---', () => {
  const mdx = `
<LessonIntroEditorial title="Slide 1" />

---

<LessonIntroKinetic title="Slide 2" />

---

# Slide 3
Nội dung kết luận
`;
  const slides = splitMdxSlides(mdx);
  assert.equal(slides.length, 3);
  assert.equal(slides[0], '<LessonIntroEditorial title="Slide 1" />');
  assert.equal(slides[1], '<LessonIntroKinetic title="Slide 2" />');
  assert.match(slides[2], /^# Slide 3/);
});

test('ignores --- separators inside triple-backtick and triple-tilde code blocks', () => {
  const mdx = `
# Slide có code block

\`\`\`yaml
---
name: demo
---
\`\`\`

~~~markdown
---
still inside tilde fence
---
~~~

---

# Slide thứ hai
`;
  const slides = splitMdxSlides(mdx);
  assert.equal(slides.length, 2);
  assert.match(slides[0], /name: demo/);
  assert.match(slides[0], /still inside tilde fence/);
  assert.equal(slides[1], '# Slide thứ hai');
});

test('strips leading YAML frontmatter by default', () => {
  const mdx = `---
title: "Bài giảng 04"
author: "TS. Nguyễn Minh Quân"
---

<LessonIntroEditorial title="Bài giảng 04" />

---

# Slide tiếp theo
`;
  const slides = splitMdxSlides(mdx);
  assert.equal(slides.length, 2);
  assert.equal(slides[0], '<LessonIntroEditorial title="Bài giảng 04" />');
  assert.equal(slides[1], '# Slide tiếp theo');
});

test('preserves frontmatter section when stripFrontmatter is false', () => {
  const mdx = `---
title: "Keep me"
---

# Body`;
  const slides = splitMdxSlides(mdx, { stripFrontmatter: false });
  assert.equal(slides.length, 2);
  assert.equal(slides[0], 'title: "Keep me"');
  assert.equal(slides[1], '# Body');
});
