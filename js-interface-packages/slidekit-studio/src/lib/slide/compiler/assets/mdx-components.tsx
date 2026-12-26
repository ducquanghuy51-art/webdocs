'use client';

import type { ComponentPropsWithoutRef, ComponentType } from 'react';
import { SlideDeck } from '../../stage/shell/SlideDeck';
import { SlideStage } from '../../stage/view/SlideStage';
import { Step } from '../../../core/state/StepContext';
import { AnimationSequence } from '../../../core/animation';
import {
  SlideKineticText,
  SlideMotionBlock,
  SlideSvgPathDraw,
} from '../../../primitives/animation';
import { SlideArchitectureNodeCanvas, SlideRichMathText, SlideScientificNumber, SlideAnnotatedEquation, SlideBeforeAfterCompare, SlideBentoShowcaseGrid, SlideSpecSheet, SlideCallout, SlideCodeBlock, SlideConnectorAnnotation, SlideCycleRadialDiagram, SlideDeviceMockupFrame, SlideDiagramFrame, SlideTheoremCard, SlideEquationDerivation, SlideFocusSpotlightLens, SlideFootnoteReferenceBar, SlideHierarchyTreeGraph, SlideSurfaceCard, SlideLiveFormulaInspector, SlideMarginaliaLayout, SlideMathBlock, SlideMatrixQuadrant2x2, SlideMediaFrame, SlideProcessChevronFlow, SlideQuoteBlock, SlideSectionHeader, SlideStepItem, SlideSumiInkAnnotation, SlideTimelineRail, SlideVennOverlapDiagram } from '../../../primitives';
import { BarChartBlock, DataTableBlock, DiffCodeBlock, DonutGaugeRing, KpiMetricTile, LineAreaChart, ProgressBenchmarkBar, ScatterPlotMatrix, TerminalBlock } from '../../../domains';
import {
  LessonIntroBlueprint,
  SlideLessonIntroTemplate,
  LessonIntroEditorial,
  LessonIntroKinetic,
} from '../../templates/opening/lesson-intro';
import {
  AgendaRoadmapBlueprint,
  SlideAgendaRoadmapTemplate,
  AgendaRoadmapEditorial,
  AgendaRoadmapKinetic,
} from '../../templates/opening/agenda-roadmap';
import {
  SectionDividerBlueprint,
  SlideSectionDividerTemplate,
  SectionDividerEditorial,
  SectionDividerKinetic,
} from '../../templates/opening/section-divider';
import {
  ConceptDefinitionBlueprint,
  ConceptDefinitionEditorial,
  ConceptDefinitionKinetic,
  SlideConceptDefinitionTemplate,
} from '../../templates/theory/concept-definition';
import {
  IntuitionAnalogyBlueprint,
  SlideIntuitionAnalogyTemplate,
  IntuitionAnalogyEditorial,
  IntuitionAnalogyKinetic,
} from '../../templates/theory/intuition-analogy';
import {
  KeyTakeawayQuoteBlueprint,
  SlideKeyTakeawayQuoteTemplate,
  KeyTakeawayQuoteEditorial,
  KeyTakeawayQuoteKinetic,
} from '../../templates/theory/key-takeaway-quote';
import {
  SplitComparisonBlueprint,
  SplitComparisonEditorial,
  SplitComparisonKinetic,
  SlideSplitComparisonTemplate,
} from '../../templates/analysis/split-comparison';
import {
  PillarGridBlueprint,
  PillarGridEditorial,
  PillarGridKinetic,
  SlidePillarGridTemplate,
} from '../../templates/analysis/pillar-grid';
import {
  VisualSpotlightBlueprint,
  VisualSpotlightEditorial,
  VisualSpotlightKinetic,
  SlideVisualSpotlightTemplate,
} from '../../templates/analysis/visual-spotlight';
import {
  TimelineEvolutionBlueprint,
  TimelineEvolutionEditorial,
  TimelineEvolutionKinetic,
  SlideTimelineEvolutionTemplate,
} from '../../templates/analysis/timeline-evolution';
import {
  SlideStepDerivationTemplate,
  StepDerivationBlueprint,
  StepDerivationEditorial,
  StepDerivationKinetic,
} from '../../templates/practice/step-derivation';
import {
  SlideCodeWalkthroughTemplate,
  CodeWalkthroughBlueprint,
  CodeWalkthroughEditorial,
  CodeWalkthroughKinetic,
} from '../../templates/practice/code-walkthrough';
import {
  SlideWorkedExampleTemplate,
  WorkedExampleBlueprint,
  WorkedExampleEditorial,
  WorkedExampleKinetic,
} from '../../templates/practice/worked-example';
import {
  SlideSummaryChecklistTemplate,
  SummaryChecklistBlueprint,
  SummaryChecklistEditorial,
  SummaryChecklistKinetic,
} from '../../templates/practice/summary-checklist';
import {
  NarrativeHookBlueprint,
  SlideNarrativeHookTemplate,
  NarrativeHookEditorial,
  NarrativeHookKinetic,
} from '../../templates/opening/narrative-hook';
import {
  DataStoryChartBlueprint,
  DataStoryChartEditorial,
  DataStoryChartKinetic,
  SlideDataStoryChartTemplate,
} from '../../templates/analysis/data-story-chart';
import {
  ProcessFrameworkBlueprint,
  ProcessFrameworkEditorial,
  ProcessFrameworkKinetic,
  SlideProcessFrameworkTemplate,
} from '../../templates/analysis/process-framework';
import {
  SlideClosingQaTemplate,
  ClosingQaBlueprint,
  ClosingQaEditorial,
  ClosingQaKinetic,
} from '../../templates/practice/closing-qa';
import {
  TheoremProofBlueprint,
  SlideTheoremProofTemplate,
  TheoremProofEditorial,
  TheoremProofKinetic,
} from '../../templates/theory/theorem-proof';
import {
  SlidePropertyAxiomsTemplate,
  PropertyAxiomsEditorial,
  PropertyAxiomsKinetic,
  PropertyAxiomsBlueprint,
} from '../../templates/theory/property-axioms';
import {
  SlideTheoremCorollaryTemplate,
  TheoremCorollaryEditorial,
  TheoremCorollaryKinetic,
  TheoremCorollaryBlueprint,
} from '../../templates/theory/theorem-corollary-edge';
import {
  FunctionAnalysisBlueprint,
  FunctionAnalysisEditorial,
  FunctionAnalysisKinetic,
} from '../../templates/stem/function-analysis';
import {
  PhysicsForceDiagramBlueprint,
  PhysicsForceDiagramEditorial,
  PhysicsForceDiagramKinetic,
} from '../../templates/stem/physics-force-diagram';
import {
  PhysicsExperimentLabBlueprint,
  PhysicsExperimentLabEditorial,
  PhysicsExperimentLabKinetic,
} from '../../templates/stem/physics-experiment-lab';
import {
  ChemistryReactionBlueprint,
  ChemistryReactionEditorial,
  ChemistryReactionKinetic,
} from '../../templates/stem/chemistry-reaction';
import {
  ChemistryMolecularBlueprint,
  ChemistryMolecularEditorial,
  ChemistryMolecularKinetic,
} from '../../templates/stem/chemistry-molecular';
import {
  AlgorithmTraceBlueprint,
  AlgorithmTraceEditorial,
  AlgorithmTraceKinetic,
} from '../../templates/stem/algorithm-trace';
import {
  SlideSystemArchitectureTemplate,
  SystemArchitectureBlueprint,
  SystemArchitectureEditorial,
  SystemArchitectureKinetic,
} from '../../templates/practice/system-architecture';
import {
  SlideVariationTable,
  SlideSignTable,
  SlideNumberLine,
  SlideForceVector,
  SlideElectricCircuit,
  SlideEnergyLevel,
  SlideBohrAtom,
  SlideOrbitalBox,
  SlideEnergyProfile,
  SlideBoxPlot,
  SlideHistogram,
  SlideScatterRegression,
  SlideCodeWindow,
  SlideCodeDiff,
  SlideTraceTable,
  SlideCoordinatePlane,
  SlideGeometryCanvas,
  SlideGraphCanvas,
  SlideRayOpticsBench,
  SlideThermoCycleDiagram,
  SlidePeriodicTableHighlight,
  SlideMoleculeDiagram,
  SlideTitrationBench,
  SlideElectrochemicalCell,
  SlideBarChart,
  SlideLineChart,
  SlideConfidenceIntervalPlot,
  SlideHypothesisTestStage,
  SlideDiscretePMFChart,
  SlideSummaryStatsPanel,
  SlideContingencyTable,
  SlideUnitCircle,
  SlideRiemannSum,
  SlideStepDerivationBoard,
  SlideVectorField2D,
  SlideWaveInterference,
  SlideSpringOscillator,
  SlideCollisionTrack,
  SlidePhaseDiagramPT,
  SlideReactionKineticsPlot,
} from '../../../domains';

export type MdxComponentMap = Record<string, ComponentType<any>>;

/**
 * Default typography and slide component mapping ready for Next.js App Router `@next/mdx`
 * or any client-side MDX provider.
 */
export const slideMdxComponents: MdxComponentMap = {
  // Engine primitives & Animation Engine v2
  SlideStage,
  SlideDeck,
  Step,
  AnimationSequence,
  SlideMotionBlock,
  SlideKineticText,
  SlideSvgPathDraw,

  // Domain-specific visuals (@webdocs/domain-visuals wrappers)
  SlideVariationTable,
  SlideSignTable,
  SlideNumberLine,
  SlideForceVector,
  SlideElectricCircuit,
  SlideEnergyLevel,
  SlideBohrAtom,
  SlideOrbitalBox,
  SlideEnergyProfile,
  SlideBoxPlot,
  SlideHistogram,
  SlideScatterRegression,
  SlideCodeWindow,
  SlideCodeDiff,
  SlideTraceTable,
  SlideCoordinatePlane,
  SlideGeometryCanvas,
  SlideGraphCanvas,
  SlideRayOpticsBench,
  SlideThermoCycleDiagram,
  SlidePeriodicTableHighlight,
  SlideMoleculeDiagram,
  SlideTitrationBench,
  SlideElectrochemicalCell,
  SlideBarChart,
  SlideLineChart,
  SlideConfidenceIntervalPlot,
  SlideHypothesisTestStage,
  SlideDiscretePMFChart,
  SlideSummaryStatsPanel,
  SlideContingencyTable,
  SlideUnitCircle,
  SlideRiemannSum,
  SlideStepDerivationBoard,
  SlideVectorField2D,
  SlideWaveInterference,
  SlideSpringOscillator,
  SlideCollisionTrack,
  SlidePhaseDiagramPT,
  SlideReactionKineticsPlot,

  // Style-neutral & surface-adaptive slide primitives (All 5 groups: 36 components)
  SlideMathBlock,
  SlideRichMathText,
  SlideScientificNumber,
  SlideAnnotatedEquation,
  SlideEquationDerivation,
  SlideCodeBlock,
  DiffCodeBlock,
  TerminalBlock,
  SlideStepItem,
  SlideDiagramFrame,
  BarChartBlock,
  LineAreaChart,
  DonutGaugeRing,
  ScatterPlotMatrix,
  DataTableBlock,
  KpiMetricTile,
  ProgressBenchmarkBar,
  SlideProcessChevronFlow,
  SlideHierarchyTreeGraph,
  SlideCycleRadialDiagram,
  SlideMatrixQuadrant2x2,
  SlideVennOverlapDiagram,
  SlideTimelineRail,
  SlideConnectorAnnotation,
  SlideMediaFrame,
  SlideDeviceMockupFrame,
  SlideBeforeAfterCompare,
  SlideCallout,
  SlideQuoteBlock,
  SlideSectionHeader,
  SlideFootnoteReferenceBar,
  SlideTheoremCard,
  SlideMarginaliaLayout,
  SlideSumiInkAnnotation,
  SlideSurfaceCard,
  SlideBentoShowcaseGrid,
  SlideFocusSpotlightLens,
  SlideSpecSheet,
  SlideArchitectureNodeCanvas,
  SlideLiveFormulaInspector,

  // Registered Slide Components (Full Library: 26 Purposes × 3 Styles = 78 Components)
  SlideLessonIntroTemplate,
  LessonIntroEditorial,
  LessonIntroKinetic,
  LessonIntroBlueprint,

  SlideAgendaRoadmapTemplate,
  AgendaRoadmapEditorial,
  AgendaRoadmapKinetic,
  AgendaRoadmapBlueprint,

  SlideSectionDividerTemplate,
  SectionDividerEditorial,
  SectionDividerKinetic,
  SectionDividerBlueprint,

  ConceptDefinitionEditorial,
  ConceptDefinitionKinetic,
  ConceptDefinitionBlueprint,
  SlideConceptDefinitionTemplate,

  SlideIntuitionAnalogyTemplate,
  IntuitionAnalogyEditorial,
  IntuitionAnalogyKinetic,
  IntuitionAnalogyBlueprint,

  SlideKeyTakeawayQuoteTemplate,
  KeyTakeawayQuoteEditorial,
  KeyTakeawayQuoteKinetic,
  KeyTakeawayQuoteBlueprint,

  SplitComparisonEditorial,
  SplitComparisonKinetic,
  SplitComparisonBlueprint,
  SlideSplitComparisonTemplate,

  PillarGridEditorial,
  PillarGridKinetic,
  PillarGridBlueprint,
  SlidePillarGridTemplate,

  VisualSpotlightEditorial,
  VisualSpotlightKinetic,
  VisualSpotlightBlueprint,
  SlideVisualSpotlightTemplate,

  TimelineEvolutionEditorial,
  TimelineEvolutionKinetic,
  TimelineEvolutionBlueprint,
  SlideTimelineEvolutionTemplate,

  SlideStepDerivationTemplate,
  StepDerivationEditorial,
  StepDerivationKinetic,
  StepDerivationBlueprint,

  SlideCodeWalkthroughTemplate,
  CodeWalkthroughEditorial,
  CodeWalkthroughKinetic,
  CodeWalkthroughBlueprint,

  SlideWorkedExampleTemplate,
  WorkedExampleEditorial,
  WorkedExampleKinetic,
  WorkedExampleBlueprint,

  SlideSummaryChecklistTemplate,
  SummaryChecklistEditorial,
  SummaryChecklistKinetic,
  SummaryChecklistBlueprint,

  SlideNarrativeHookTemplate,
  NarrativeHookEditorial,
  NarrativeHookKinetic,
  NarrativeHookBlueprint,

  DataStoryChartEditorial,
  DataStoryChartKinetic,
  DataStoryChartBlueprint,
  SlideDataStoryChartTemplate,

  ProcessFrameworkEditorial,
  ProcessFrameworkKinetic,
  ProcessFrameworkBlueprint,
  SlideProcessFrameworkTemplate,

  SlideClosingQaTemplate,
  ClosingQaEditorial,
  ClosingQaKinetic,
  ClosingQaBlueprint,

  SlideTheoremProofTemplate,
  TheoremProofEditorial,
  TheoremProofKinetic,
  TheoremProofBlueprint,
  SlidePropertyAxiomsTemplate,
  PropertyAxiomsEditorial,
  PropertyAxiomsKinetic,
  PropertyAxiomsBlueprint,
  SlideTheoremCorollaryTemplate,
  TheoremCorollaryEditorial,
  TheoremCorollaryKinetic,
  TheoremCorollaryBlueprint,

  FunctionAnalysisEditorial,
  FunctionAnalysisKinetic,
  FunctionAnalysisBlueprint,

  PhysicsForceDiagramEditorial,
  PhysicsForceDiagramKinetic,
  PhysicsForceDiagramBlueprint,

  PhysicsExperimentLabEditorial,
  PhysicsExperimentLabKinetic,
  PhysicsExperimentLabBlueprint,

  ChemistryReactionEditorial,
  ChemistryReactionKinetic,
  ChemistryReactionBlueprint,

  ChemistryMolecularEditorial,
  ChemistryMolecularKinetic,
  ChemistryMolecularBlueprint,

  AlgorithmTraceEditorial,
  AlgorithmTraceKinetic,
  AlgorithmTraceBlueprint,

  SlideSystemArchitectureTemplate,
  SystemArchitectureEditorial,
  SystemArchitectureKinetic,
  SystemArchitectureBlueprint,

  // Presentation-scaled prose primitives (calibrated for 1280x720 stage)
  h1: (props: ComponentPropsWithoutRef<'h1'>) => (
    <h1
      {...props}
      className={`font-serif text-[48px] leading-[1.14] font-semibold tracking-[-0.02em] text-zinc-900 mb-5 ${props.className ?? ''}`}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      {...props}
      className={`text-[32px] leading-[1.22] font-bold tracking-[-0.02em] text-zinc-900 mb-4 ${props.className ?? ''}`}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<'h3'>) => (
    <h3
      {...props}
      className={`text-[22px] leading-[1.3] font-semibold text-zinc-800 mb-3 ${props.className ?? ''}`}
    />
  ),
  p: (props: ComponentPropsWithoutRef<'p'>) => (
    <p
      {...props}
      className={`text-[19px] leading-[1.6] text-zinc-600 mb-4 ${props.className ?? ''}`}
    />
  ),
  ul: (props: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      {...props}
      className={`list-disc pl-7 space-y-2.5 text-[18px] leading-[1.55] text-zinc-700 mb-5 ${props.className ?? ''}`}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      {...props}
      className={`list-decimal pl-7 space-y-2.5 text-[18px] leading-[1.55] text-zinc-700 mb-5 ${props.className ?? ''}`}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      {...props}
      className={`my-6 py-4 px-6 border-y border-zinc-300 font-serif italic text-[24px] leading-[1.45] text-zinc-800 ${props.className ?? ''}`}
    />
  ),
  code: (props: ComponentPropsWithoutRef<'code'>) => (
    <code
      {...props}
      className={`font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-zinc-900/5 text-zinc-900 ${props.className ?? ''}`}
    />
  ),
  pre: (props: ComponentPropsWithoutRef<'pre'>) => (
    <pre
      {...props}
      className={`font-mono text-[15px] leading-[1.6] p-5 rounded-xl bg-zinc-950 text-zinc-100 overflow-x-auto my-5 ${props.className ?? ''}`}
    />
  ),
  hr: (props: ComponentPropsWithoutRef<'hr'>) => (
    <hr {...props} className={`my-8 border-zinc-200 ${props.className ?? ''}`} />
  ),
};

/**
 * Next.js App Router compatible hook/factory for `mdx-components.tsx`.
 */
export function useMDXComponents(components: MdxComponentMap = {}): MdxComponentMap {
  return {
    ...slideMdxComponents,
    ...components,
  };
}

export { useMDXComponents as useSlideMDXComponents };
