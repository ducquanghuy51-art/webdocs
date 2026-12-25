import {describe, expect, it} from 'vitest';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {TONE_ICON_PATHS, TONES} from '@webdocs/scene-renderer/theme';
import {StaticFrameProvider, VideoThemeProvider} from '../../../src/lib/core/index';
import {VideoCallout} from '../../../src/lib/primitives/index';

describe('biểu tượng hộp ghi chú', () => {
  it('VideoCallout vẽ đúng bộ biểu tượng chung ở cả năm sắc thái', () => {
    for (const tone of TONES) {
      const html = renderToStaticMarkup(
        <VideoThemeProvider>
          <StaticFrameProvider frame={24} fps={30} width={1920} height={1080}>
            <VideoCallout tone={tone}>Nội dung</VideoCallout>
          </StaticFrameProvider>
        </VideoThemeProvider>,
      );
      expect([...html.matchAll(/<path d="([^"]+)"/g)].map((match) => match[1])).toEqual(TONE_ICON_PATHS[tone]);
    }
  });
});
