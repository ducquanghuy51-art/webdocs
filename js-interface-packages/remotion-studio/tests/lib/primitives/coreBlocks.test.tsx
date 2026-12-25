import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import * as primitives from '../../../src/lib/primitives';
import {StaticFrameProvider, VIDEO_THEMES, VideoThemeProvider} from '../../../src/lib/core';
import {SHOWCASE_ITEMS} from '../../../src/app/showcase/registry';

const SRC = path.resolve(__dirname, '../../../src');
const FOLDERS = ['typography', 'code', 'media', 'surfaces'];

const files = (dir: string): string[] =>
  readdirSync(dir, {withFileTypes: true}).flatMap((entry) =>
    entry.isDirectory() ? files(path.join(dir, entry.name)) : [path.join(dir, entry.name)],
  );

const frame = (node: React.ReactNode, theme: keyof typeof VIDEO_THEMES = 'editorial', at = 300) =>
  renderToStaticMarkup(
    <StaticFrameProvider frame={at} width={1920} height={1080}>
      <VideoThemeProvider theme={theme}>{node}</VideoThemeProvider>
    </StaticFrameProvider>,
  );

const P = primitives as unknown as Record<string, React.FC<any>>;

const SAMPLES: Record<string, object> = {
  VideoRichMathText: {content: 'Với $x>0$ thì ==đúng==.'},
  VideoScientificNumber: {value: 6.02e23, unit: 'mol^{-1}', title: 'Số Avogadro', caption: 'Số hạt'},
  VideoAnnotatedEquation: {
    latex: 'F = ma',
    title: 'Định luật II',
    caption: 'Newton',
    annotations: [{symbolLatex: 'F', meaning: 'hợp lực', unit: 'N', seriesIndex: 1}],
  },
  VideoEquationDerivation: {
    title: 'Giải',
    steps: [{latex: '2x &= 4', detail: 'đề bài'}, {latex: 'x &= 2', emphasis: true}],
  },
  VideoQuoteBlock: {quote: 'Toán học là ngôn ngữ.', author: 'Galileo', source: 'Il Saggiatore'},
  VideoBeforeAfterCompare: {before: 'cũ', after: 'mới', title: 'Đổi', beforeLabel: 'Trước', afterLabel: 'Sau'},
  VideoCodeBlock: {code: 'a = 1\nb = 2\nc = 3', highlightLines: '2-3', title: 'vi_du.py', caption: 'Ba dòng', language: 'python'},
  VideoMediaFrame: {src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', alt: 'Con lắc', source: 'SGK Vật lí 11', caption: 'Hình 1'},
  VideoSurfaceCard: {title: 'Ghi nhớ', tone: 'success', children: 'Nội dung thẻ'},
};

describe('khối lõi P1', () => {
  it.each(Object.keys(SAMPLES))('%s nhận đúng thuộc tính hợp đồng ở bốn theme', (name) => {
    const Component = P[name];
    expect(Component, name).toBeTypeOf('function');
    for (const theme of Object.keys(VIDEO_THEMES) as (keyof typeof VIDEO_THEMES)[]) {
      const html = frame(<Component {...SAMPLES[name]} className="khoi" />, theme);
      expect(html).toContain('khoi');
    }
  });

  it('tiêu đề, chú thích, nguồn và chú thích ký hiệu đều hiện', () => {
    const html = Object.entries(SAMPLES)
      .map(([name, props]) => (P[name] ? frame(React.createElement(P[name], props)) : ''))
      .join('');
    for (const text of ['Số Avogadro', 'Số hạt', 'Định luật II', 'Newton', 'hợp lực', 'đề bài', 'Galileo', 'Il Saggiatore', 'Trước', 'Sau', 'vi_du.py', 'Ba dòng', 'SGK Vật lí 11', 'Hình 1', 'Ghi nhớ']) {
      expect(html, text).toContain(text);
    }
    expect(html).not.toContain('katex-error');
  });

  it('khối mã đọc được chuỗi dòng nổi bật và không viết phông tay', () => {
    const html = frame(React.createElement(P.VideoCodeBlock ?? 'div', SAMPLES.VideoCodeBlock));
    expect(html.match(/data-highlighted="true"/g)).toHaveLength(2);
    expect(html).not.toMatch(/font-family:\s*monospace/);
  });

  it('khung đầu ẩn, animate={false} hiện đủ ngay', () => {
    const Card = P.VideoSurfaceCard ?? 'div';
    expect(frame(<Card delayFrames={10}>x</Card>, 'editorial', 0)).toMatch(/opacity:0[;"]/);
    expect(frame(<Card delayFrames={10} animate={false}>x</Card>, 'editorial', 0)).not.toMatch(/opacity:0[;"]/);
  });

  it('không còn tên cũ', () => {
    const old = ['RichMathText', 'ScientificNumber', 'AnnotatedEquation', 'CodeSnippet', 'MediaFrame', 'GlassSurface', 'ShimmerSheen', 'TiltCard3D', 'KineticText', 'AnimatedNumber', 'BulletRevealList', 'KaraokeCaption', 'InlineEmphasisText', 'RotatingText', 'TimecodeCounter', 'EquationSweep'];
    expect(old.filter((name) => name in P)).toEqual([]);
  });

  it('không màu viết cứng, không monospace viết tay, không bóng cứng', () => {
    const bad: string[] = [];
    for (const file of FOLDERS.flatMap((folder) => files(path.join(SRC, 'lib/primitives', folder)))) {
      // Latex.tsx: hạ tầng tô màu công thức, mẫu khớp mã màu do người dùng truyền vào colorMap.
      readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
        if (/#[0-9a-fA-F]{6}\b|['"`]rgba?\(\d|monospace|boxShadow:[^,]*\d+px \d+px 0 /.test(line) && !/SAFE_COLOR_PATTERN|\^\(#/.test(line)) {
          bad.push(`${path.basename(file)}:${index + 1}`);
        }
      });
    }
    expect(bad).toEqual([]);
  });
});

describe('F-11: công thức trong danh mục không thừa dấu gạch chéo', () => {
  // Thuộc tính JSX viết bằng ngoặc kép không xử lý `\\`, nên hai gạch chéo lọt nguyên vào KaTeX.
  const DOUBLED = /\b\w*([Ll]atex|content|label|Label)="[^"\n]*\\\\[A-Za-z,;!{]/;

  it('trong cảnh demo', () => {
    const bad = files(path.join(SRC, 'app/showcase/catalog'))
      .filter((file) => file.endsWith('.demos.tsx'))
      .flatMap((file) =>
        readFileSync(file, 'utf8')
          .split('\n')
          .flatMap((line, index) => (DOUBLED.test(line) ? [`${path.basename(file)}:${index + 1}`] : [])),
      );
    expect(bad).toEqual([]);
  });

  it('trong đoạn mã mẫu người dùng chép', () => {
    const bad = SHOWCASE_ITEMS.filter((item) => DOUBLED.test(item.usageCode ?? '')).map((item) => item.id);
    expect(bad).toEqual([]);
  });
});
