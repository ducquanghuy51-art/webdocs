import {describe, expect, it} from 'vitest';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {
  VideoThemeProvider,
  StaticFrameProvider,
} from '../../../src/lib/core/index';
import {
  VideoHeading,
  VideoKicker,
  VideoBody,
  VideoCaption,
  VideoRichMathText,
  parseRichMathTokens,
  VideoScientificNumber,
  buildScientificLatex,
  VideoBulletRevealList,
  VideoAnnotatedEquation,
  VideoKaraokeCaption,
  VideoInlineEmphasisText,
  parseEmphasisSegments,
  VideoRotatingText,
  VideoTimecodeCounter,
  formatTimecode,
} from '../../../src/lib/primitives/index';

const wrap = (node: React.ReactNode, frame = 30) =>
  renderToStaticMarkup(
    <VideoThemeProvider>
      <StaticFrameProvider frame={frame} fps={30} width={1920} height={1080}>
        {node}
      </StaticFrameProvider>
    </VideoThemeProvider>
  );

describe('primitives/typography atomic primitives', () => {
  it('parses mixed VideoRichMathText tokens accurately', () => {
    const tokens = parseRichMathTokens(
      'Xét $x > 0$ với **điều kiện** ==quan trọng==: $$y = x^2$$'
    );
    expect(tokens.map((t) => t.kind)).toEqual([
      'text',
      'inline-math',
      'text',
      'bold',
      'text',
      'highlight',
      'text',
      'display-math',
    ]);
    expect(tokens[1].content).toBe('x > 0');
    expect(tokens[7].content).toBe('y = x^2');
  });

  it('formats scientific, uncertainty, and range LaTeX strings', () => {
    expect(
      buildScientificLatex({
        value: 6.022e23,
        mode: 'scientific',
        decimals: 3,
        unit: 'mol^{-1}',
      })
    ).toBe('6.022 \\times 10^{23}\\;\\mathrm{mol^{-1}}');

    expect(
      buildScientificLatex({
        value: 9.81,
        uncertainty: 0.02,
        mode: 'uncertainty',
        decimals: 2,
        unit: 'm/s^2',
      })
    ).toBe('(9.81 \\pm 0.02)\\;\\mathrm{m/s^2}');

    expect(
      buildScientificLatex({
        value: 2.5,
        rangeEnd: 7.5,
        mode: 'range',
        decimals: 1,
      })
    ).toBe('[2.5,\\; 7.5]');
  });

  it('parses VideoInlineEmphasisText segments and formats Timecode', () => {
    const segs = parseEmphasisSegments('Giữ [[từ khóa]] đúng chỗ.');
    expect(segs).toEqual([
      {text: 'Giữ ', emphasized: false},
      {text: 'từ khóa', emphasized: true},
      {text: ' đúng chỗ.', emphasized: false},
    ]);

    expect(formatTimecode(65.42, true)).toBe('01:05.42');
    expect(formatTimecode(65.42, false)).toBe('01:05');
  });

  it('renders all atomic typography primitives without throwing', () => {
    const html = wrap(
      <div>
        <VideoKicker animate>Kicker</VideoKicker>
        <VideoHeading animate>Heading</VideoHeading>
        <VideoBody animate>Body</VideoBody>
        <VideoCaption animate>Caption</VideoCaption>
        <VideoRichMathText content="Tổng $a+b$ bằng ==c==." />
        <VideoScientificNumber value={6.02e23} unit="mol^{-1}" />
        <VideoBulletRevealList
          activeIndex={0}
          items={[{title: 'Ý 1'}, {title: 'Ý 2'}]}
        />
        <VideoAnnotatedEquation
          latex="E = mc^2"
          annotations={[{symbolLatex: 'E', meaning: 'Năng lượng', offsetPercent: 10}]}
        />
        <VideoKaraokeCaption text="Phụ đề từng từ" />
        <VideoInlineEmphasisText text="Nhấn [[trọng tâm]]" variant="underline" />
        <VideoRotatingText prefix="Học" words={['Toán', 'Lý']} />
        <VideoTimecodeCounter mode="countdown" startSeconds={20} />
      </div>
    );
    expect(html).toContain('Kicker');
    expect(html).toContain('Heading');
    expect(html).toContain('Phụ');
    expect(html).toContain('đề');
  });
});
