import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  CANONICAL_UNIFIED_LESSONS,
  COMPUTE_VISUAL_CONTRACT,
  compileLessonForMedium,
  getCoreRenderer,
  validateUnifiedLesson,
} from '../src/index.js';

const h = React.createElement;

function countTag(markup: string, tag: string): number {
  return (markup.match(new RegExp(`<${tag}\\b`, 'g')) ?? []).length;
}

test('CANONICAL_UNIFIED_LESSONS covers all 5 subjects and all 12 compute packages validly', () => {
  assert.equal(CANONICAL_UNIFIED_LESSONS.length, 5);
  const subjects = new Set(CANONICAL_UNIFIED_LESSONS.map((l) => l.subject));
  assert.deepEqual([...subjects].sort(), ['charts', 'chemistry', 'code', 'math', 'physics']);

  const coveredPackages = new Set(CANONICAL_UNIFIED_LESSONS.flatMap((l) => l.computePackages));
  for (const pkg of COMPUTE_VISUAL_CONTRACT.computePackages) {
    assert.ok(coveredPackages.has(pkg), `Missing compute package coverage: ${pkg}`);
  }

  for (const lesson of CANONICAL_UNIFIED_LESSONS) {
    const res = validateUnifiedLesson(lesson);
    assert.equal(res.ok, true, `${lesson.id} validation errors: ${res.errors.join(', ')}`);
  }
});

test('Cross-Medium Parity: same lesson produces identical geometry, KaTeX, and theme palette across video, slide, and book', () => {
  for (const lesson of CANONICAL_UNIFIED_LESSONS) {
    const compiled = (['video', 'slide', 'book'] as const).map((medium) =>
      compileLessonForMedium(lesson, medium, { forceComplete: true }),
    );
    const [video, slide, book] = compiled;

    for (const entry of compiled) {
      assert.equal(entry.theme.canonicalId, lesson.canonicalTheme);
      assert.equal(entry.theme.passesWcagAa, true);
      assert.equal(entry.theme.canvas, video.theme.canvas);
      assert.equal(entry.theme.ink, video.theme.ink);
      assert.equal(entry.theme.primary, video.theme.primary);
      assert.equal(entry.theme.accent, video.theme.accent);
    }

    for (let i = 0; i < lesson.blocks.length; i += 1) {
      const vb = video.blocks[i];
      const sb = slide.blocks[i];
      const bb = book.blocks[i];
      assert.equal(vb.katexHtml, sb.katexHtml);
      assert.equal(sb.katexHtml, bb.katexHtml);
      if (vb.katexHtml) {
        assert.match(vb.katexHtml, /class="katex"/);
      }

      const Renderer = getCoreRenderer(vb.component);
      assert.ok(Renderer, `Missing renderer ${vb.component}`);
      const videoHtml = renderToStaticMarkup(h(Renderer, { ...vb.data, theme: video.theme.canonicalId, progress: vb.progress }));
      const slideHtml = renderToStaticMarkup(h(Renderer, { ...sb.data, theme: slide.theme.canonicalId, progress: sb.progress }));
      const bookHtml = renderToStaticMarkup(h(Renderer, { ...bb.data, theme: book.theme.canonicalId, progress: bb.progress }));

      assert.equal(videoHtml, slideHtml);
      assert.equal(slideHtml, bookHtml);
      assert.equal(countTag(videoHtml, 'svg'), countTag(bookHtml, 'svg'));
      assert.doesNotMatch(videoHtml, /NaN|Infinity|undefined/);
    }
  }
});

test('compileLessonForMedium resolves medium-specific progress when forceComplete is false', () => {
  const mathLesson = CANONICAL_UNIFIED_LESSONS[0];
  const book = compileLessonForMedium(mathLesson, 'book');
  const slide = compileLessonForMedium(mathLesson, 'slide', { currentStep: 1 });
  const video = compileLessonForMedium(mathLesson, 'video', { frame: 0 });

  assert.equal(book.blocks[1].progress, 1);
  assert.equal(slide.blocks[0].progress, 1);
  assert.equal(slide.blocks[1].progress, 0.25);
  assert.equal(video.blocks[0].progress, 0);
});
