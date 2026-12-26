import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  FastTableView,
  VisualSpotlightEditorial,
} from '../../src/lib';
import { FastComputeErrorBox } from '@webdocs/scene-renderer';
import { computeFastComputeShowcaseEnvelopes } from './fast-compute-showcase.compute';

const METRIC_LABELS: Record<string, string> = {
  columns: 'Số cột bảng biến thiên',
  centroidX: 'Hoành độ trọng tâm',
  distance: 'Khoảng cách ngắn nhất A → D',
  mean: 'Trung bình',
  range: 'Tầm xa (m)',
  efficiency: 'Hiệu suất',
  wavelengthM: 'Bước sóng (m)',
  energyEv: 'Năng lượng (eV)',
  symbol: 'Nguyên tố',
  geometry: 'Hình học',
  iupacName: 'Tên IUPAC',
  spinState: 'Trạng thái spin',
};

const describeMetrics = (metrics: Record<string, unknown>): string =>
  Object.entries(metrics)
    .map(([key, value]) => `${METRIC_LABELS[key] ?? key}: ${String(value)}`)
    .join('; ');

export function createFastComputeShowcaseSlides(): ReactNode[] {
  try {
    const envelopes = computeFastComputeShowcaseEnvelopes();
    return envelopes.map((env, idx) =>
      createElement(VisualSpotlightEditorial, {
        key: `showcase-${env.engine}`,
        eyebrow: `Showcase 12/12 · ${env.engine}`,
        title: `Minh họa Chuẩn ${idx + 1}: ${env.engine}`,
        figureNumber: `SC.${idx + 1}`,
        figureCaption: `Hình minh họa tính bằng gói ${env.engine}.`,
        diagramPreset: 'vector-projection',
        visual: env.table
          ? createElement(
              'div',
              { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: 12, width: '100%' } },
              createElement(FastSceneView, { scene: env.scene as never, theme: 'editorial' }),
              createElement(FastTableView, { data: env.table, compact: true, theme: 'editorial' }),
            )
          : createElement(FastSceneView, {
              scene: env.scene as never,
              theme: 'editorial',
            }),
        annotations: [
          {
            id: `ann-${env.engine}`,
            badge: `S${idx + 1}`,
            title: `Engine: ${env.engine}`,
            detail: describeMetrics(env.metrics ?? {}),
          },
        ],
      }),
    );
  } catch (err) {
    return [createElement(FastComputeErrorBox, { key: 'showcase-err', error: err })];
  }
}
