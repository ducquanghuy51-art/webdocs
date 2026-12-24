import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  FastTableView,
  VisualSpotlightEditorial,
} from '../../src/lib';
import { FastComputeErrorBox } from '@webdocs/scene-renderer';
import { computeFastComputeShowcaseEnvelopes } from './fast-compute-showcase.compute';

export function createFastComputeShowcaseSlides(): ReactNode[] {
  try {
    const envelopes = computeFastComputeShowcaseEnvelopes();
    return envelopes.map((env, idx) =>
      createElement(VisualSpotlightEditorial, {
        key: `showcase-${env.engine}`,
        kicker: `Showcase 12/12 · ${env.engine}`,
        title: `Minh họa Chuẩn ${idx + 1}: ${env.engine}`,
        figureNumber: `Hình SC.${idx + 1}`,
        caption: `Kết xuất thống nhất bằng <FastSceneView /> cho gói ${env.engine}.`,
        diagramPreset: 'vector-projection',
        visual: env.table
          ? createElement(
              'div',
              { style: { display: 'grid', gap: 12, width: '100%' } },
              createElement(FastSceneView, { scene: env.scene as never, style: 'academic-editorial' }),
              createElement(FastTableView, { data: env.table, compact: true, style: 'academic-editorial' }),
            )
          : createElement(FastSceneView, {
              scene: env.scene as never,
              style: 'academic-editorial',
            }),
        annotations: [
          {
            id: `ann-${env.engine}`,
            code: `S${idx + 1}`,
            title: `Engine: ${env.engine}`,
            detail: `Metrics: ${JSON.stringify(env.metrics ?? {})}`,
          },
        ],
      }),
    );
  } catch (err) {
    return [createElement(FastComputeErrorBox, { key: 'showcase-err', error: err })];
  }
}
