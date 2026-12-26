import {
  mathBlockEntry,
  richMathTextEntry,
  scientificNumberEntry,
  annotatedEquationEntry,
  equationDerivationEntry,
} from '../typography/registry';
import { codeBlockEntry, diffCodeBlockEntry, terminalBlockEntry } from '../code/registry';
import {
  mediaMaskFrameEntry,
  deviceMockupFrameEntry,
  beforeAfterCompareEntry,
} from '../media/registry';
import {
  diagramFrameEntry,
  editorialTheoremCardEntry,
  liquidGlassPanelEntry,
  blueprintSpecSheetEntry,
} from '../surfaces/registry';
import {
  processChevronFlowEntry,
  hierarchyTreeGraphEntry,
  cycleRadialDiagramEntry,
  matrixQuadrant2x2Entry,
  vennOverlapDiagramEntry,
  timelineRailEntry,
  connectorAnnotationEntry,
} from '../diagrams/registry';
import {
  stepItemEntry,
  calloutBoxEntry,
  quoteBlockEntry,
  sectionHeaderEntry,
  footnoteReferenceBarEntry,
  sumiInkAnnotationEntry,
} from '../overlays/registry';
import { motionBlockEntry, kineticTextEntry, svgPathDrawEntry, motionPathTrackEntry } from '../animation/registry';
import { focusSpotlightLensEntry } from '../effects/registry';
import {
  marginaliaLayoutEntry,
  bentoShowcaseGridEntry,
  architectureNodeCanvasEntry,
  liveFormulaInspectorEntry,
} from '../signatures/registry';
import {
  barChartBlockEntry,
  lineAreaChartEntry,
  donutGaugeRingEntry,
  scatterPlotMatrixEntry,
  dataTableBlockEntry,
  kpiMetricTileEntry,
  progressBenchmarkBarEntry,
} from './charts/registry';
import type { PrimitiveCategory, PrimitiveRegistryEntry } from './types';

/** Thứ tự ở đây là thứ tự hiển thị trong danh mục. Dữ liệu của từng khối nằm ở `registry.ts` cạnh nhóm. */
export const PRIMITIVE_REGISTRY: PrimitiveRegistryEntry<any>[] = [
  mathBlockEntry,
  richMathTextEntry,
  scientificNumberEntry,
  annotatedEquationEntry,
  equationDerivationEntry,
  codeBlockEntry,
  diffCodeBlockEntry,
  terminalBlockEntry,
  stepItemEntry,
  motionBlockEntry,
  kineticTextEntry,
  svgPathDrawEntry,
  motionPathTrackEntry,
  diagramFrameEntry,
  barChartBlockEntry,
  lineAreaChartEntry,
  donutGaugeRingEntry,
  scatterPlotMatrixEntry,
  dataTableBlockEntry,
  kpiMetricTileEntry,
  progressBenchmarkBarEntry,
  processChevronFlowEntry,
  hierarchyTreeGraphEntry,
  cycleRadialDiagramEntry,
  matrixQuadrant2x2Entry,
  vennOverlapDiagramEntry,
  timelineRailEntry,
  connectorAnnotationEntry,
  mediaMaskFrameEntry,
  deviceMockupFrameEntry,
  beforeAfterCompareEntry,
  calloutBoxEntry,
  quoteBlockEntry,
  sectionHeaderEntry,
  footnoteReferenceBarEntry,
  editorialTheoremCardEntry,
  marginaliaLayoutEntry,
  sumiInkAnnotationEntry,
  liquidGlassPanelEntry,
  bentoShowcaseGridEntry,
  focusSpotlightLensEntry,
  blueprintSpecSheetEntry,
  architectureNodeCanvasEntry,
  liveFormulaInspectorEntry,
];

export function getPrimitiveById(id: string): PrimitiveRegistryEntry<any> | undefined {
  return PRIMITIVE_REGISTRY.find((entry) => entry.id === id);
}

export function getPrimitivesByCategory(
  category: PrimitiveCategory,
): PrimitiveRegistryEntry<any>[] {
  return PRIMITIVE_REGISTRY.filter((entry) => entry.category === category);
}

export function getPrimitiveCategoryCounts(): Record<PrimitiveCategory, number> {
  const counts: Record<PrimitiveCategory, number> = {
    core: 0,
    data: 0,
    diagrams: 0,
    media: 0,
    signature: 0,
  };
  for (const entry of PRIMITIVE_REGISTRY) {
    counts[entry.category] += 1;
  }
  return counts;
}
