import {describe, expect, it} from 'vitest';
import React, {type ComponentType} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import {getCoreRenderer} from '@webdocs/domain-visuals/renderers';
import {StaticFrameProvider, VideoThemeProvider} from '../../../src/lib/core/index';
import * as domains from '../../../src/lib/domains/index';

const wrappers = domains as unknown as Record<string, ComponentType<object>>;
const wrap = (node: React.ReactNode) =>
  renderToStaticMarkup(
    <VideoThemeProvider>
      <StaticFrameProvider frame={24} fps={30} width={1920} height={1080}>
        {node}
      </StaticFrameProvider>
    </VideoThemeProvider>,
  );

describe('vỏ hình của video', () => {
  it('mọi vỏ truyền medium video và vẽ công thức bằng KaTeX', () => {
    const wrong = DOMAIN_CATALOG_METADATA.filter(({id, defaultProps}) => {
      const Wrapper = wrappers[`Video${id.replace(/View$/, '')}`];
      const Renderer = getCoreRenderer(id)!;
      const expected = wrap(
        <Renderer {...defaultProps} theme="blueprint" medium="video" latexMode="svg-foreign-object" progress={1} />,
      );
      return wrap(<Wrapper {...defaultProps} {...{theme: 'blueprint', progress: 1}} />) !== expected;
    }).map((item) => item.id);
    expect(wrong).toEqual([]);
  });
});
