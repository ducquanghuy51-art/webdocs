import React from 'react';
import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {CANONICAL_UNIFIED_LESSONS, compileLessonForMedium} from '@webdocs/domain-visuals/lessons';
import {VideoCoreRendererShell} from '../../../src/lib/domains';

describe('Unified Lesson -> VideoCoreRendererShell Parity (plan-053 GĐ 4)', () => {
  it('renders all 5 subject lessons through VideoCoreRendererShell cleanly', () => {
    for (const lesson of CANONICAL_UNIFIED_LESSONS) {
      const compiled = compileLessonForMedium(lesson, 'video', {forceComplete: true});
      for (const block of compiled.blocks) {
        const html = renderToStaticMarkup(
          <VideoCoreRendererShell
            component={block.component}
            data={block.data}
            theme={compiled.theme.canonicalId}
            progress={block.progress}
            aspectRatio="16:9"
          />,
        );
        expect(html).toContain('data-medium="video"');
        expect(html).not.toContain('NaN');
      }
    }
  });
});
