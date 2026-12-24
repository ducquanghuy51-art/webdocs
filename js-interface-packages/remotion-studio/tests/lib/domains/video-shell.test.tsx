import React from 'react';
import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {VideoCoreRendererShell} from '../../../src/lib/domains';

describe('VideoCoreRendererShell (plan-053 GĐ 3)', () => {
  it('renders stateless core renderer with video medium metadata, progress, and 9:16/16:9 aspect ratio', () => {
    for (const aspectRatio of ['16:9', '9:16'] as const) {
      for (const progress of [0, 0.5, 1]) {
        const html = renderToStaticMarkup(
          <VideoCoreRendererShell
            component="UnitCircleView"
            data={{angleDeg: 120, showTan: true}}
            progress={progress}
            beatDelayFrames={6}
            aspectRatio={aspectRatio}
            theme="modern"
          />,
        );
        expect(html).toContain('data-medium="video"');
        expect(html).toContain(`data-aspect-ratio="${aspectRatio}"`);
        expect(html).toContain('<svg');
        expect(html).not.toContain('NaN');
      }
    }
  });

  it('returns null gracefully when component name is unknown', () => {
    const html = renderToStaticMarkup(
      <VideoCoreRendererShell component="UnknownVisual" data={{}} progress={1} />,
    );
    expect(html).toBe('');
  });
});
