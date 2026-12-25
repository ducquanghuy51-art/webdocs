export {
  VideoSceneScaffold,
  type VideoSceneScaffoldProps,
} from './VideoSceneScaffold';
export {
  DEFAULT_STAGGER_FRAMES,
  MAX_BUILD_DURATION_FRAMES,
  MIN_HOLD_BEAT_FRAMES,
  resolveChoreographyBeat,
  resolveSceneEntranceOpacity,
  resolveStaggeredReveal,
  resolveSceneProgress,
  resolveTemplateTypeScale,
  type ChoreographyBeatPlan,
  type TemplateTypeScale,
  type VideoSceneArchetype,
  type VideoSceneChromeVariant,
  type VideoSceneSurfaceMode,
  type VideoSceneTemplateBaseProps,
  type VideoTemplateRegistryEntry,
} from './video-template-helpers';
export {
  defineVideoTemplate,
  type TemplateBodyProps,
  type VideoTemplateDefinition,
} from './defineVideoTemplate';
export {HEADER_FRAMES, TemplateFrame, type TemplateFrameProps} from './TemplateFrame';
export {withSample} from './withSample';
export {FitFormula, type FitFormulaProps} from './FitFormula';
export {TemplateErrorPanel, type TemplateErrorPanelProps} from './TemplateErrorPanel';
export {TemplateText, type TemplateTextProps} from './TemplateText';
export {checkLatexSyntax} from './checkLatex';
export {highlightSymbol} from './highlightSymbol';
export {
  limitItems,
  resolvePace,
  risingStyle,
  useTemplateScene,
  type TemplateScene,
  type TemplateTiming,
} from './templateScene';
export {mixColors} from './mixColors';
