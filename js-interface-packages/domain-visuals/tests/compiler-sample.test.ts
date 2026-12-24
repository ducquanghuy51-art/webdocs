import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CANONICAL_COMPILER_FILENAME,
  CANONICAL_COMPILER_SAMPLE_MDX,
  parseCanonicalCompilerMdx,
} from '../src/templates/index.js';

test('parseCanonicalCompilerMdx parses canonical lesson-01.mdx cleanly with 0 errors', () => {
  assert.equal(CANONICAL_COMPILER_FILENAME, 'lesson-01.mdx');
  const parsed = parseCanonicalCompilerMdx(CANONICAL_COMPILER_SAMPLE_MDX);
  assert.equal(parsed.errors.length, 0);
  assert.equal(parsed.frontmatter.title, 'Nguyên lý Bất biến & Ứng dụng Giải thuật');
  assert.equal(parsed.frontmatter.theme, 'editorial');
  assert.equal(parsed.frontmatter.lessonNumber, '08');
  assert.equal(parsed.frontmatter.instructor, 'TS. Nguyễn Minh Quân');
  assert.equal(parsed.objectives.length, 3);
  assert.match(parsed.formulaLatex, /P\(s_0\)/);
  assert.ok(parsed.bodyParagraphs.length >= 1);
});

test('parseCanonicalCompilerMdx reports syntax errors on unclosed frontmatter, tag, or math block', () => {
  const badFm = parseCanonicalCompilerMdx('---\ntitle: "Broken"');
  assert.ok(badFm.errors.some((e) => e.includes('Frontmatter')));

  const badTag = parseCanonicalCompilerMdx('<LessonIntro objectives={["A"]}');
  assert.ok(badTag.errors.some((e) => e.includes('<LessonIntro')));

  const badMath = parseCanonicalCompilerMdx('$$\nx^2 + 1');
  assert.ok(badMath.errors.some((e) => e.includes('$$')));
});
