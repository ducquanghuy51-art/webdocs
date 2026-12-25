// Native Remotion math extensions; ưu tiên các wrapper chuẩn `Video*` trong `./Video*.tsx` cho thành phần dùng chung đa studio.
export {CoordinateContext, useCoordinateSystem, computeMathDomains} from './contexts/CoordinateContext';
export type {
  CoordinateContextValue,
  MathBoundTarget,
  ComputeMathDomainsOptions,
} from './contexts/CoordinateContext';
export {
  normalizeScalarFn,
  getScalarFnDomain,
  normalizeParametricFn,
  getParametricRange,
  normalizePoint2D,
  normalizeVerticalAsymptotes,
} from './contexts/fastcalcTypes';
export type {
  ScalarFnInput,
  ParametricFnInput,
  Point2DInput,
  IntervalEndpointInput,
  IntervalSetInput,
  AsymptotesInput,
} from './contexts/fastcalcTypes';
export {CalcCoordinatePlane} from './fastcalc/CalcCoordinatePlane';
export type {CalcCoordinatePlaneProps, TickFormatPreset} from './fastcalc/CalcCoordinatePlane';
export {CalcAnimatedCurve} from './fastcalc/layers/CalcAnimatedCurve';
export type {CalcAnimatedCurveProps} from './fastcalc/layers/CalcAnimatedCurve';
export {CalcShadedArea} from './fastcalc/layers/CalcShadedArea';
export type {CalcShadedAreaProps} from './fastcalc/layers/CalcShadedArea';
export {CalcVector} from './fastcalc/layers/CalcVector';
export type {CalcVectorProps} from './fastcalc/layers/CalcVector';
export {CalcPointMarker} from './fastcalc/layers/CalcPointMarker';
export type {CalcPointMarkerProps, PointLabelPosition} from './fastcalc/layers/CalcPointMarker';
export {CalcAsymptoteLine} from './fastcalc/layers/CalcAsymptoteLine';
export type {CalcAsymptoteLineProps} from './fastcalc/layers/CalcAsymptoteLine';
export {CalcTangentLine} from './fastcalc/layers/CalcTangentLine';
export type {CalcTangentLineProps} from './fastcalc/layers/CalcTangentLine';
export {CalcHalfPlaneRegion} from './fastcalc/layers/CalcHalfPlaneRegion';
export type {CalcHalfPlaneRegionProps} from './fastcalc/layers/CalcHalfPlaneRegion';
export {AlgFormulaReveal} from './standalone/AlgFormulaReveal';
export type {AlgFormulaRevealProps} from './standalone/AlgFormulaReveal';
export {CalcVariationTable} from './fastcalc/CalcVariationTable';
export type {
  CalcVariationTableProps,
  VariationColumnNode,
  VariationInterval,
  VariationYPosition,
} from './fastcalc/CalcVariationTable';
export {CalcSignTable} from './fastcalc/CalcSignTable';
export type {CalcSignTableProps, SignTableRow, SignMark, SignIntervalValue} from './fastcalc/CalcSignTable';
export {CalcNumberLine} from './fastcalc/CalcNumberLine';
export type {
  CalcNumberLineProps,
  NumberInterval,
  NumberLineTick,
  BracketEndpoint,
} from './fastcalc/CalcNumberLine';
export {AlgStepDerivation} from './standalone/AlgStepDerivation';
export type {AlgStepDerivationProps, DerivationStep} from './standalone/AlgStepDerivation';
export {
  GeometryContext,
  useGeometryCanvas,
  normalizeGeoPoint,
  computeGeoDomains,
} from './contexts/GeometryContext';
export type {
  GeometryContextValue,
  GeoPointInput,
  GeoLineInput,
  GeoCircleInput,
  GeoConicInput,
  GeoTriangleInput,
  GeoVectorInput,
  GeoBoundableInput,
  ComputeGeoDomainsOptions,
} from './contexts/GeometryContext';
export {GeometryCanvas} from './fastgeo/GeometryCanvas';
export type {GeometryCanvasProps} from './fastgeo/GeometryCanvas';
export {GeoPoint} from './fastgeo/layers/GeoPoint';
export type {GeoPointProps} from './fastgeo/layers/GeoPoint';
export {GeoSegment} from './fastgeo/layers/GeoSegment';
export type {GeoSegmentProps} from './fastgeo/layers/GeoSegment';
export {GeoLine} from './fastgeo/layers/GeoLine';
export type {GeoLineProps} from './fastgeo/layers/GeoLine';
export {GeoPolygon} from './fastgeo/layers/GeoPolygon';
export type {GeoPolygonProps} from './fastgeo/layers/GeoPolygon';
export {GeoCircle} from './fastgeo/layers/GeoCircle';
export type {GeoCircleProps} from './fastgeo/layers/GeoCircle';
export {GeoAngle} from './fastgeo/layers/GeoAngle';
export type {GeoAngleProps} from './fastgeo/layers/GeoAngle';
export {GeoVector} from './fastgeo/layers/GeoVector';
export type {GeoVectorProps} from './fastgeo/layers/GeoVector';
export {CalcUnitCircle} from './fastcalc/CalcUnitCircle';
export type {CalcUnitCircleProps} from './fastcalc/CalcUnitCircle';
export {StatProbabilityTree} from './standalone/StatProbabilityTree';
export type {StatProbabilityTreeProps, ProbabilityNode} from './standalone/StatProbabilityTree';
export {Space3DContext, useSpace3D, normalizePoint3D} from './contexts/Space3DContext';
export type {Space3DContextValue, SpaceProjectionMode, SpacePointInput} from './contexts/Space3DContext';
export {Space3DCanvas} from './space3d/Space3DCanvas';
export type {Space3DCanvasProps} from './space3d/Space3DCanvas';
export {SpacePolyhedron3D} from './space3d/layers/SpacePolyhedron3D';
export type {SpacePolyhedron3DProps, PolyhedronPreset, PolyhedronParams} from './space3d/layers/SpacePolyhedron3D';
export {SpaceSegment} from './space3d/layers/SpaceSegment';
export type {SpaceSegmentProps} from './space3d/layers/SpaceSegment';
export {SpacePlaneSlice} from './space3d/layers/SpacePlaneSlice';
export type {SpacePlaneSliceProps} from './space3d/layers/SpacePlaneSlice';
export {SpaceDihedralAngleMarker} from './space3d/layers/SpaceDihedralAngleMarker';
export type {SpaceDihedralAngleMarkerProps} from './space3d/layers/SpaceDihedralAngleMarker';
export {SpaceOxyzAxes} from './space3d/layers/SpaceOxyzAxes';
export type {SpaceOxyzAxesProps} from './space3d/layers/SpaceOxyzAxes';
export {CalcRiemannSum} from './fastcalc/layers/CalcRiemannSum';
export type {CalcRiemannSumProps, RiemannMethod} from './fastcalc/layers/CalcRiemannSum';
export {CalcCobwebPlot} from './fastcalc/CalcCobwebPlot';
export type {CalcCobwebPlotProps} from './fastcalc/CalcCobwebPlot';
export {StatVennDiagram} from './standalone/StatVennDiagram';
export type {StatVennDiagramProps, VennSetInput, VennHighlightRegion} from './standalone/StatVennDiagram';
export {AlgTermGrouping} from './standalone/AlgTermGrouping';
export type {AlgTermGroupingProps, TermGroupItem} from './standalone/AlgTermGrouping';
export {CalcSolidOfRevolution} from './fastcalc/CalcSolidOfRevolution';
export type {CalcSolidOfRevolutionProps} from './fastcalc/CalcSolidOfRevolution';
export {StatCombinatorialGrid} from './standalone/StatCombinatorialGrid';
export type {
  StatCombinatorialGridProps,
  GridCellHighlight,
  GridLatticePath,
} from './standalone/StatCombinatorialGrid';
export {AlgModularCircle} from './standalone/AlgModularCircle';
export type {
  AlgModularCircleProps,
  ModularEdge,
  ModularStepMode,
} from './standalone/AlgModularCircle';
export {GeoArc} from './fastgeo/layers/GeoArc';
export type {GeoArcProps} from './fastgeo/layers/GeoArc';
export {GeoSector} from './fastgeo/layers/GeoSector';
export type {GeoSectorProps, GeoSectorVariant} from './fastgeo/layers/GeoSector';
export {GeoSegmentMark} from './fastgeo/layers/GeoSegmentMark';
export type {GeoSegmentMarkProps} from './fastgeo/layers/GeoSegmentMark';
export {GeoTheoremBadge} from './fastgeo/GeoTheoremBadge';
export type {GeoTheoremBadgeProps} from './fastgeo/GeoTheoremBadge';
export {GeoConic} from './fastgeo/layers/GeoConic';
export type {GeoConicProps, GeoConicKind} from './fastgeo/layers/GeoConic';
export {GeoTransformMorph} from './fastgeo/layers/GeoTransformMorph';
export type {
  GeoTransformMorphProps,
  GeoTransformMode,
} from './fastgeo/layers/GeoTransformMorph';
export {GeoLocus} from './fastgeo/layers/GeoLocus';
export type {GeoLocusProps} from './fastgeo/layers/GeoLocus';
export {GeoSweep} from './fastgeo/layers/GeoSweep';
export type {GeoSweepProps, GeoSweepSegment} from './fastgeo/layers/GeoSweep';
export {SpaceSphere} from './space3d/layers/SpaceSphere';
export type {SpaceSphereProps} from './space3d/layers/SpaceSphere';
export {SpacePlane} from './space3d/layers/SpacePlane';
export type {SpacePlaneProps} from './space3d/layers/SpacePlane';
export {SpaceVector3D} from './space3d/layers/SpaceVector3D';
export type {SpaceVector3DProps} from './space3d/layers/SpaceVector3D';
export {CalcIntervalSetVisualizer} from './fastcalc/CalcIntervalSetVisualizer';
export type {
  CalcIntervalSetVisualizerProps,
  IntervalSetOperation,
} from './fastcalc/CalcIntervalSetVisualizer';
export {CalcLinearProgramSweep} from './fastcalc/CalcLinearProgramSweep';
export type {CalcLinearProgramSweepProps} from './fastcalc/CalcLinearProgramSweep';
export {CalcSequencePlot} from './fastcalc/CalcSequencePlot';
export type {CalcSequencePlotProps, SequencePoint} from './fastcalc/CalcSequencePlot';
export {CalcComplexPlane, CalcComplexVector} from './fastcalc/CalcComplexPlane';
export type {CalcComplexPlaneProps, CalcComplexVectorProps} from './fastcalc/CalcComplexPlane';
export {CalcPolarGrid, CalcPolarCurve} from './fastcalc/layers/CalcPolarCurve';
export type {CalcPolarGridProps, CalcPolarCurveProps} from './fastcalc/layers/CalcPolarCurve';
export {CalcTaylorApproximation} from './fastcalc/CalcTaylorApproximation';
export type {
  CalcTaylorApproximationProps,
  TaylorApproximationItem,
} from './fastcalc/CalcTaylorApproximation';
export {CalcSlopeField} from './fastcalc/CalcSlopeField';
export type {CalcSlopeFieldProps} from './fastcalc/CalcSlopeField';
export {CalcDistributionCurve} from './fastcalc/CalcDistributionCurve';
export type {CalcDistributionCurveProps} from './fastcalc/CalcDistributionCurve';
export {CalcAlgebraicTransformBoard} from './fastcalc/CalcAlgebraicTransformBoard';
export type {
  CalcAlgebraicTransformBoardProps,
  AlgebraicTransformStep,
} from './fastcalc/CalcAlgebraicTransformBoard';
export {
  GraphCanvas,
  GraphNode,
  GraphEdge,
  useGraphCanvas,
} from './fastgraph/GraphCanvas';
export type {
  GraphCanvasProps,
  GraphNodeProps,
  GraphEdgeProps,
  GraphContextValue,
  GraphNodeData,
  GraphEdgeData,
  GraphNodeState,
  GraphEdgeState,
} from './fastgraph/GraphCanvas';
export {GraphAlgorithmView} from './fastgraph/GraphAlgorithmView';
export type {
  GraphAlgorithmViewProps,
  GraphAlgorithmStep,
} from './fastgraph/GraphAlgorithmView';
export {GraphMinHeapView} from './fastgraph/GraphMinHeapView';
export type {
  GraphMinHeapViewProps,
  MinHeapQueueItem,
} from './fastgraph/GraphMinHeapView';
export {GraphFlowNetworkView} from './fastgraph/GraphFlowNetworkView';
export type {GraphFlowNetworkViewProps, FlowEdgeData} from './fastgraph/GraphFlowNetworkView';
export {GraphBipartiteView} from './fastgraph/GraphBipartiteView';
export type {
  GraphBipartiteViewProps,
  BipartiteEdgeData,
} from './fastgraph/GraphBipartiteView';
export {GraphTreeHierarchyView} from './fastgraph/GraphTreeHierarchyView';
export type {GraphTreeHierarchyViewProps} from './fastgraph/GraphTreeHierarchyView';
export {GraphDisjointSetView} from './fastgraph/GraphDisjointSetView';
export type {
  GraphDisjointSetViewProps,
  DisjointSetGroup,
} from './fastgraph/GraphDisjointSetView';
export {GraphTwoSatView} from './fastgraph/GraphTwoSatView';
export type {
  GraphTwoSatViewProps,
  TwoSatClauseEdge,
} from './fastgraph/GraphTwoSatView';
export {GraphGridTilingView} from './fastgraph/GraphGridTilingView';
export type {
  GraphGridTilingViewProps,
  GridTilePlacement,
} from './fastgraph/GraphGridTilingView';
export {VideoVariationTable} from './VideoVariationTable';
export type {VideoVariationTableProps} from './VideoVariationTable';
export {VideoSignTable} from './VideoSignTable';
export type {VideoSignTableProps} from './VideoSignTable';
export {VideoNumberLine} from './VideoNumberLine';
export type {VideoNumberLineProps} from './VideoNumberLine';
export {VideoCoordinatePlane} from './VideoCoordinatePlane';
export type {VideoCoordinatePlaneProps} from './VideoCoordinatePlane';
export {VideoGeometryCanvas} from './VideoGeometryCanvas';
export type {VideoGeometryCanvasProps} from './VideoGeometryCanvas';
export {VideoGraphCanvas} from './VideoGraphCanvas';
export type {VideoGraphCanvasProps} from './VideoGraphCanvas';
export {VideoUnitCircle} from './VideoUnitCircle';
export type {VideoUnitCircleProps} from './VideoUnitCircle';
export {VideoRiemannSum} from './VideoRiemannSum';
export type {VideoRiemannSumProps} from './VideoRiemannSum';
export {VideoStepDerivationBoard} from './VideoStepDerivationBoard';
export type {VideoStepDerivationBoardProps} from './VideoStepDerivationBoard';
export {VideoVectorField2D} from './VideoVectorField2D';
export type {VideoVectorField2DProps} from './VideoVectorField2D';
export {VideoProbabilityTree} from './VideoProbabilityTree';
export type {VideoProbabilityTreeProps} from './VideoProbabilityTree';
export {VideoVennProbability} from './VideoVennProbability';
export type {VideoVennProbabilityProps} from './VideoVennProbability';
