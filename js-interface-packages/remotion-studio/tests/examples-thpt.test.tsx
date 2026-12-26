import React from 'react';
import {Thumbnail} from '@remotion/player';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import * as examples from '../examples';

const names = Object.keys(examples).filter((name) => name.startsWith('Thpt'));

const render = (name: string): string =>
  renderToStaticMarkup(
    <Thumbnail
      component={(examples as unknown as Record<string, React.FC>)[name]!}
      frameToDisplay={210}
      fps={30}
      durationInFrames={240}
      compositionWidth={1920}
      compositionHeight={1080}
    />,
  );

describe('video mẫu nhóm THPT', () => {
  it('có đủ 16 video', () => expect(names).toHaveLength(16));

  it.each(names)('%s dựng được hình, công thức không lỗi, không lộ tên hàm nội bộ', (name) => {
    const html = render(name);
    expect(html).not.toContain('⚠️');
    expect(html).not.toContain('katex-error');
    expect(html).toContain('data-thpt-lesson');
    expect(html).not.toMatch(/100% fastgeo|compute[A-Z]\w+/);
  });
});
