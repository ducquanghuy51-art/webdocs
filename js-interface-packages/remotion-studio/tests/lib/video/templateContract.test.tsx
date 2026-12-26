import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {
  checkTemplateProps,
  MIN_HOLD_FRAMES,
  validateTemplateProfile,
} from '@webdocs/domain-visuals/contracts';
import {
  RenderCapabilitiesProvider,
  StaticFrameProvider,
  VIDEO_THEMES,
  VideoThemeProvider,
} from '@lib/core';
import {
  conceptDefinitionProfile as profile,
  VideoConceptDefinitionScene,
  type VideoConceptDefinitionSceneProps,
} from '../../../src/lib/video/templates/theory';
import {
  checkLatexSyntax,
  highlightSymbol,
  mixColors,
  resolvePace,
} from '../../../src/lib/video/templates/shared';
import {TEMPLATES_THEORY_ITEMS} from '../../../src/app/showcase/catalog/templates/theory.data';

const render = (
  props: Partial<VideoConceptDefinitionSceneProps>,
  {frame = 324, duration = 325, reducedMotion = false} = {},
) =>
  renderToStaticMarkup(
    <RenderCapabilitiesProvider reducedMotion={reducedMotion}>
      <StaticFrameProvider frame={frame} fps={30} durationInFrames={duration}>
        <VideoThemeProvider theme="editorial">
          <VideoConceptDefinitionScene {...(props as VideoConceptDefinitionSceneProps)} />
        </VideoThemeProvider>
      </StaticFrameProvider>
    </RenderCapabilitiesProvider>,
  );
const withoutProgress = (html: string) =>
  html.replace(/<div data-video-scene-progress[^>]*><\/div>/, '');
const {typical, shortest, longest} = profile.samples;

describe('Kiểu gốc của template video', () => {
  it('hồ sơ concept-definition đủ và khớp ba mẫu', () => {
    expect(validateTemplateProfile(profile)).toEqual([]);
  });

  it('dữ liệu sai hiện thông báo nêu đúng trường', () => {
    const missing = render({title: 'Đạo hàm'});
    expect(missing).toContain('data-template-error="VideoConceptDefinitionScene"');
    expect(missing).toContain('statement');
    const long = render({title: 'Đạo hàm', statement: 'x '.repeat(200)});
    expect(long).toContain('role="alert"');
    const latex = render({...shortest, formulaLatex: '\\frac{1}{'});
    expect(latex).toContain('formulaLatex');
    expect(latex).toContain('Công thức sai cú pháp');
  });

  it('ba mẫu không có lỗi và mang phông chữ của theme vào công thức', () => {
    for (const sample of [typical, shortest, longest]) {
      const html = render(sample);
      expect(html).not.toContain('role="alert"');
      expect(html).toContain('data-video-scene-purpose="concept-definition"');
      expect(html).toContain('box-sizing:border-box');
      expect(html).toContain('--remotion-ui-font:');
    }
  });

  it('giữ yên khung cuối, kể cả khi cảnh ngắn', () => {
    for (const duration of [325, 180, 90]) {
      const last = withoutProgress(render(typical, {frame: duration - 1, duration}));
      const heldFrom = Math.max(0, duration - MIN_HOLD_FRAMES);
      expect(withoutProgress(render(typical, {frame: heldFrom, duration}))).toBe(last);
      expect(last).not.toMatch(/opacity:0/);
    }
    expect(profile.rules.enterFrames).toBe(250);
    expect(withoutProgress(render(typical, {frame: 250}))).toBe(withoutProgress(render(typical)));
  });

  it('giảm chuyển động thì mọi khung là khung cuối', () => {
    const still = withoutProgress(render(typical, {frame: 0, reducedMotion: true}));
    expect(still).toBe(withoutProgress(render(typical)));
  });

  it('kể theo thứ tự: công thức, ký hiệu, điều kiện', () => {
    const [accent, plain] = [VIDEO_THEMES.editorial.colors.accent, VIDEO_THEMES.editorial.colors.textPrimary];
    expect(mixColors(accent, plain, 1).toLowerCase()).toBe(plain.toLowerCase());
    // Khung 100: đang giải thích ký hiệu thứ nhất nên công thức có đúng phần đó mang màu nhấn.
    expect(render(typical, {frame: 100})).toContain('\\textcolor');
    expect(render(typical, {frame: 60})).not.toContain('\\textcolor');
    expect(render(typical)).not.toContain('\\textcolor');
  });

  it('nhịp chỉ nhanh lên khi cảnh không đủ dài', () => {
    const timing = {delayFrames: 0, enterFrames: 100, holdFrames: 45};
    expect(resolvePace({...timing, durationInFrames: 600})).toBe(1);
    expect(resolvePace({...timing, durationInFrames: 95})).toBeCloseTo(0.5);
    expect(resolvePace({...timing, durationInFrames: 40})).toBe(0);
  });

  it('chỉ tô ký hiệu, không tô chữ thường hay ký hiệu có chỉ số khác', () => {
    expect(highlightSymbol('x + x_0 + \\text{max}', 'x', '#f00')).toBe(
      '\\textcolor{#f00}{x} + x_0 + \\text{max}',
    );
    expect(highlightSymbol('a^x', 'x', '#f00')).toBe('a^{\\textcolor{#f00}{x}}');
    expect(highlightSymbol('\\frac{x - x_0}{2}', 'x-x_0', '#f00')).toBe(
      '\\frac{\\textcolor{#f00}{x - x_0}}{2}',
    );
  });

  it('kiểm công thức cả trong mảng và trong chữ', () => {
    expect(checkLatexSyntax({...typical})).toEqual([]);
    expect(checkLatexSyntax({conditions: ['đúng', 'sai $\\sqrt{$']})[0]?.path).toBe('conditions[1]');
  });

  it('trang demo dùng đúng ví dụ và mô tả trong hồ sơ', () => {
    const item = TEMPLATES_THEORY_ITEMS.find((entry) => entry.id.endsWith('concept-definition'))!;
    expect(item.usageCode).toBe(profile.docs.jsx);
    expect(item.summary).toBe(profile.purposeVi);
    const described = Object.fromEntries(item.props.map((prop) => [prop.name, prop.description]));
    expect(described).toMatchObject(profile.fields);
    expect(item.durationInFrames).toBeGreaterThanOrEqual(
      profile.rules.enterFrames + profile.rules.holdFrames,
    );
    expect(checkTemplateProps('video', profile.id, {...typical}, profile.capacity)).toEqual([]);
  });
});

import * as THEORY from '../../../src/lib/video/templates/theory';

describe.each([
  ['intuition-analogy', THEORY.intuitionAnalogyProfile, THEORY.VideoIntuitionAnalogyScene],
  ['key-takeaway-quote', THEORY.keyTakeawayQuoteProfile, THEORY.VideoKeyTakeawayQuoteScene],
  ['theorem-proof', THEORY.theoremProofProfile, THEORY.VideoTheoremProofScene],
  ['theorem-corollary-edge', THEORY.theoremCorollaryProfile, THEORY.VideoTheoremCorollaryScene],
  ['property-axioms', THEORY.propertyAxiomsProfile, THEORY.VideoPropertyAxiomsScene],
] as const)('Template lý thuyết %s', (id, lesson, component) => {
  const Scene = component as unknown as React.FC<Record<string, unknown>>;
  const draw = (props: object, frame = 599, reducedMotion = false) =>
    withoutProgress(
      renderToStaticMarkup(
        <RenderCapabilitiesProvider reducedMotion={reducedMotion}>
          <StaticFrameProvider frame={frame} fps={30} durationInFrames={600}>
            <VideoThemeProvider theme="editorial">
              <Scene {...(props as Record<string, unknown>)} />
            </VideoThemeProvider>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>,
      ),
    );

  it('hồ sơ đủ và khớp ba mẫu', () => {
    expect(validateTemplateProfile(lesson as never)).toEqual([]);
  });

  it('ba mẫu dựng được, giữ yên khung cuối và theo giảm chuyển động', () => {
    for (const sample of Object.values(lesson.samples)) {
      const last = draw(sample);
      expect(last).not.toContain('role="alert"');
      expect(last).toContain(`data-video-scene-purpose="${id}"`);
      expect(last).not.toMatch(/opacity:0[;"]/);
      expect(draw(sample, 600 - MIN_HOLD_FRAMES)).toBe(last);
      expect(draw(sample, 0, true)).toBe(last);
    }
    expect(draw(lesson.samples.typical, lesson.rules.enterFrames)).toBe(draw(lesson.samples.typical));
  });

  it('dữ liệu thiếu thì báo lỗi, không tự lấy nội dung mặc định', () => {
    expect(draw({title: 'Thiếu dữ liệu'})).toContain('role="alert"');
  });
});
