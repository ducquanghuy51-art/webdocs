import {
  adaptAppliedCellToProps,
  adaptAppliedTitrationToProps,
  adaptBohrConfigToProps,
  adaptBohrLevelsToEnergyProps,
  adaptDomainToNumberLineProps,
  adaptEmCircuitToProps,
  adaptGeoSceneToGeometryProps,
  adaptGraphTraceToTableProps,
  adaptInorganicComplexToMoleculeProps,
  adaptMechanicsForcesToProps,
  adaptOrganicMoleculeToProps,
  adaptStatsRegressionToScatterProps,
  adaptStatsSummaryToBoxGroup,
  adaptThermoCycleToProps,
  adaptVariationModelToProps,
} from '@webdocs/domain-visuals/adapters';
import { sliceSceneByStep, type SceneIR } from '@webdocs/scene-renderer';
import { getSceneLatexLabels } from 'fastcalc/ir';
import type { LatexLabel } from 'fastcalc/types';
import type { Table as FastTable } from 'faststats/types';
import type { DataTableColumn, DataTableRow, PrimitiveSurface } from '../../primitives';
import type { SlideComputeStyleId } from '../theme/theme-mapper';

export const COMPUTE_STYLE_TO_SURFACE: Record<SlideComputeStyleId, PrimitiveSurface> = {
  'academic-editorial': 'editorial',
  'obsidian-kinetic': 'kinetic',
  'blueprint-studio': 'blueprint',
};

export function extractInteractiveSceneMetadata(
  scene: SceneIR,
  visibleLayerCount?: number,
): {
  visibleLayers: SceneIR['layers'];
  latexLabels: readonly LatexLabel[];
} {
  const scopedScene =
    typeof visibleLayerCount === 'number'
      ? sliceSceneByStep(scene, visibleLayerCount - 1)
      : scene;
  const visibleLayers = scopedScene.layers.filter((layer) => layer.visible);
  // getSceneLatexLabels chỉ đọc primitive và viewport, giống nhau ở cả 12 gói.
  const latexLabels = getSceneLatexLabels({ ...scopedScene, layers: visibleLayers } as unknown as Parameters<typeof getSceneLatexLabels>[0]);
  return { visibleLayers, latexLabels };
}

export function parseFastStatsCsv(csv?: string, fallback?: number[]): number[] {
  if (fallback && fallback.length > 0) return fallback;
  if (!csv) return [];
  return csv
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
}

export function convertFastTableToBlockData(table: FastTable): {
  columns: DataTableColumn[];
  rows: DataTableRow[];
} {
  const columns: DataTableColumn[] = table.headers.map((header, idx) => {
    const hasNumeric = table.rows.some((r) => typeof r[idx] === 'number');
    return {
      key: `col_${idx}`,
      label: header,
      align: hasNumeric ? 'right' : 'left',
      numeric: hasNumeric,
    };
  });

  const rows: DataTableRow[] = table.rows.map((row, rowIdx) => {
    const cells: Record<string, string | number> = {};
    table.headers.forEach((_, idx) => {
      const cell = row[idx];
      cells[`col_${idx}`] =
        typeof cell === 'boolean' ? (cell ? 'Có' : 'Không') : (cell ?? '—');
    });
    return { id: `row-${rowIdx}`, cells };
  });

  return { columns, rows };
}

/**
 * Bộ 15 adapter chuẩn từ `@webdocs/domain-visuals/adapters` định tuyến trực tiếp
 * đầu ra `fast*` sang props cho các component `Slide*` trong `slidekit-studio`.
 */
export const SLIDE_DOMAIN_ADAPTERS = {
  variation: adaptVariationModelToProps,
  domainNumberLine: adaptDomainToNumberLineProps,
  statsBoxGroup: adaptStatsSummaryToBoxGroup,
  statsScatter: adaptStatsRegressionToScatterProps,
  bohrConfig: adaptBohrConfigToProps,
  bohrLevels: adaptBohrLevelsToEnergyProps,
  graphTrace: adaptGraphTraceToTableProps,
  geoScene: adaptGeoSceneToGeometryProps,
  mechanicsForces: adaptMechanicsForcesToProps,
  thermoCycle: adaptThermoCycleToProps,
  emCircuit: adaptEmCircuitToProps,
  inorganicComplex: adaptInorganicComplexToMoleculeProps,
  organicMolecule: adaptOrganicMoleculeToProps,
  appliedTitration: adaptAppliedTitrationToProps,
  appliedCell: adaptAppliedCellToProps,
} as const;

export type SlideDomainAdapterKey = keyof typeof SLIDE_DOMAIN_ADAPTERS;

export function buildSlideDomainProps<K extends SlideDomainAdapterKey>(
  key: K,
  ...args: Parameters<(typeof SLIDE_DOMAIN_ADAPTERS)[K]>
): ReturnType<(typeof SLIDE_DOMAIN_ADAPTERS)[K]> {
  const fn = SLIDE_DOMAIN_ADAPTERS[key] as (...params: unknown[]) => ReturnType<(typeof SLIDE_DOMAIN_ADAPTERS)[K]>;
  return fn(...args);
}
