/** Template nào nhận trường nào ở từng studio (guide-008, mục 6). Đây là nơi duy nhất quyết định. */
import type { InterfaceMedium } from './naming.js';
import type { TemplateFieldName } from './template-content.js';

export interface StudioFields {
  readonly required: readonly TemplateFieldName[];
  readonly optional: readonly TemplateFieldName[];
  /** Phải có ít nhất một trong các trường này. */
  readonly anyOf?: readonly TemplateFieldName[];
}

/**
 * Thuộc tính mà template có hôm nay, khai riêng từng studio.
 * Khóa theo đúng thứ tự của `CANONICAL_TEMPLATE_PURPOSES`.
 */
export const TEMPLATE_DATA_FIELDS = {
  'lesson-intro': {
    video: { required: ['objectives'], optional: ['courseLabel', 'lessonNumber', 'instructor', 'durationLabel'] },
    slide: { required: ['objectives'], optional: ['courseLabel', 'lessonNumber', 'instructor', 'durationLabel', 'subject', 'level'] },
    book: { required: ['objectives'], optional: ['courseLabel', 'instructor', 'durationLabel', 'lead'] },
  },
  'agenda-roadmap': {
    video: { required: ['agenda'], optional: [] },
    slide: { required: ['agenda'], optional: ['durationLabel'] },
    book: { required: ['agenda'], optional: [] },
  },
  'section-divider': {
    video: { required: ['sectionNumber'], optional: ['lead'] },
    slide: { required: ['sectionNumber'], optional: ['lead', 'durationLabel', 'courseLabel'] },
    book: { required: ['sectionNumber'], optional: ['lead'] },
  },
  'narrative-hook': {
    video: { required: ['question'], optional: ['statistic'] },
    slide: { required: ['question'], optional: ['lead', 'statistic'] },
    book: { required: ['question'], optional: ['statistic'] },
  },
  'concept-definition': {
    video: { required: ['statement'], optional: ['formulaLatex', 'notations', 'conditions', 'visual'] },
    slide: { required: ['statement'], optional: ['formulaLatex', 'notations', 'conditions', 'equationNumber'] },
    book: { required: ['statement'], optional: ['formulaLatex'] },
  },
  'intuition-analogy': {
    video: { required: ['analogy', 'concept'], optional: ['mappings', 'visual'] },
    slide: { required: ['analogy', 'concept'], optional: ['formulaLatex', 'mappings'] },
    book: { required: ['analogy', 'concept'], optional: [] },
  },
  'key-takeaway-quote': {
    video: { required: ['quote'], optional: ['author', 'source', 'context', 'takeaways'] },
    slide: { required: ['quote'], optional: ['author', 'context'] },
    book: { required: ['quote'], optional: ['author', 'source'] },
  },
  'theorem-proof': {
    video: { required: ['statement', 'proofSteps'], optional: ['lead', 'proofMethod', 'visual', 'corollaries', 'counterexample', 'activeIndex'] },
    slide: { required: ['statement', 'proofSteps'], optional: ['formulaLatex', 'theoremLabel', 'marginNotes', 'fastGeoPreset', 'fastGeoStepIndex'] },
    book: { required: ['statement', 'proofSteps'], optional: ['lead'] },
  },
  'theorem-corollary-edge': {
    video: { required: ['statement', 'corollaries'], optional: ['conditions', 'counterexample', 'visual'] },
    slide: { required: ['statement', 'corollaries'], optional: ['conditions', 'counterexample'] },
    book: { required: ['statement', 'corollaries'], optional: ['conditions', 'counterexample'] },
  },
  'property-axioms': {
    video: { required: ['axioms'], optional: ['activeIndex'] },
    slide: { required: ['axioms'], optional: [] },
    book: { required: ['axioms'], optional: [] },
  },
  'split-comparison': {
    video: { required: ['left', 'right', 'rows'], optional: [] },
    slide: { required: ['left', 'right', 'rows'], optional: ['verdict'] },
    book: { required: ['left', 'right', 'rows'], optional: [] },
  },
  'pillar-grid': {
    video: { required: ['pillars'], optional: [] },
    slide: { required: ['pillars'], optional: [] },
    book: { required: ['pillars'], optional: [] },
  },
  'visual-spotlight': {
    video: { required: ['annotations'], optional: ['figureCaption'] },
    slide: { required: ['annotations'], optional: ['visual', 'figureCaption', 'figureNumber', 'diagramPreset', 'fastGeoPreset', 'fastCalcPreset'], anyOf: ['visual', 'diagramPreset', 'fastGeoPreset', 'fastCalcPreset'] },
    book: { required: ['figureCaption'], optional: [] },
  },
  'timeline-evolution': {
    video: { required: ['milestones'], optional: [] },
    slide: { required: ['milestones'], optional: [] },
    book: { required: ['milestones'], optional: [] },
  },
  'data-story-chart': {
    video: { required: ['chart'], optional: ['metrics'] },
    slide: { required: ['insight'], optional: ['chart', 'metrics', 'fastStatsValues', 'fastStatsCsv'], anyOf: ['chart', 'fastStatsValues', 'fastStatsCsv'] },
    book: { required: ['insight'], optional: [] },
  },
  'process-framework': {
    video: { required: ['stages'], optional: [] },
    slide: { required: ['stages'], optional: ['principle', 'limitation'] },
    book: { required: ['stages'], optional: [] },
  },
  'step-derivation': {
    video: { required: ['steps'], optional: ['conclusion'] },
    slide: { required: ['steps'], optional: ['problem', 'givenLatex', 'conclusion', 'fastCalcExpression'] },
    book: { required: ['steps'], optional: ['conclusion'] },
  },
  'code-walkthrough': {
    video: { required: ['code', 'language', 'codeNotes'], optional: [] },
    slide: { required: ['code', 'language', 'codeNotes'], optional: ['filename', 'complexityNote'] },
    book: { required: ['code'], optional: [] },
  },
  'worked-example': {
    video: { required: ['problem'], optional: ['steps', 'strategy', 'answer'], anyOf: ['steps', 'answer'] },
    slide: { required: ['problem', 'answer'], optional: ['steps', 'givenLatex', 'strategy', 'insight', 'fastCalcExpression'] },
    book: { required: ['problem', 'steps'], optional: [] },
  },
  'summary-checklist': {
    video: { required: ['checklist'], optional: ['nextAction'] },
    slide: { required: ['checklist'], optional: ['nextAction', 'nextLesson', 'reading'] },
    book: { required: ['checklist'], optional: [] },
  },
  'closing-qa': {
    video: { required: ['questions'], optional: ['lead', 'instructor'] },
    slide: { required: ['questions'], optional: ['lead', 'instructor', 'instructorRole', 'contact'] },
    book: { required: ['questions'], optional: ['lead'] },
  },
  'system-architecture': {
    video: { required: ['layers'], optional: [] },
    slide: { required: ['layers'], optional: ['specs', 'nodes', 'edges', 'terminalEntries'] },
    book: { required: ['layers'], optional: [] },
  },
  'function-analysis': {
    video: { required: ['formulaLatex'], optional: ['domainLatex', 'keyPoints'] },
    slide: { required: [], optional: ['variationTable', 'plot', 'fastCalcExpression', 'equationNumber', 'formulaParts', 'formulaTerms'], anyOf: ['variationTable', 'plot', 'fastCalcExpression'] },
    book: { required: ['formulaLatex'], optional: ['variationTable'] },
  },
  'physics-force-diagram': {
    video: { required: ['quantities'], optional: ['forceDiagram'] },
    slide: { required: ['quantities', 'forceDiagram'], optional: ['figureCaption', 'steps'] },
    book: { required: ['quantities', 'forceDiagram'], optional: ['formulaLatex'] },
  },
  'physics-experiment-lab': {
    video: { required: ['measurements', 'conclusion'], optional: ['hypothesis'] },
    slide: { required: ['conclusion'], optional: ['apparatus', 'scatterPlot', 'dataTable', 'circuit'], anyOf: ['scatterPlot', 'dataTable', 'circuit'] },
    book: { required: ['measurements'], optional: ['formulaLatex', 'dataTable', 'circuit', 'visual'] },
  },
  'chemistry-reaction': {
    video: { required: ['formulaLatex'], optional: ['enthalpyLatex', 'mechanismSteps'] },
    slide: { required: ['formulaLatex', 'energyProfile'], optional: ['conditions', 'mechanismSteps'] },
    book: { required: ['formulaLatex', 'energyProfile'], optional: [] },
  },
  'chemistry-molecular': {
    video: { required: ['formulaLatex'], optional: ['geometry', 'properties'] },
    slide: { required: ['formulaLatex'], optional: ['atoms', 'bonds', 'bohrAtom', 'moleculeName', 'geometry', 'properties', 'insight'], anyOf: ['atoms', 'bohrAtom'] },
    book: { required: ['formulaLatex', 'atoms'], optional: ['bonds'] },
  },
  'algorithm-trace': {
    video: { required: [], optional: ['timeComplexity', 'spaceComplexity'] },
    slide: { required: [], optional: ['traceTable', 'timeComplexity', 'spaceComplexity', 'frames', 'targetLabel', 'code', 'language', 'filename', 'fastGraphDemo', 'fastGraphSource', 'fastGraphTarget'], anyOf: ['traceTable', 'frames', 'fastGraphDemo', 'fastGraphSource'] },
    book: { required: ['traceTable'], optional: ['lead'] },
  },
} as const satisfies Readonly<Record<string, Readonly<Record<InterfaceMedium, StudioFields>>>>;

export type TemplateId = keyof typeof TEMPLATE_DATA_FIELDS;
export const TEMPLATE_IDS = Object.keys(TEMPLATE_DATA_FIELDS) as readonly TemplateId[];

/**
 * Tên dành sẵn: khi nào một studio cần thêm nội dung này thì phải dùng đúng tên đã ghi.
 * Đây không phải việc phải làm: template chưa có các thuộc tính này, hồ sơ không cần mô tả chúng.
 */
export const TEMPLATE_RESERVED_FIELDS: Readonly<
  Record<TemplateId, Readonly<Partial<Record<InterfaceMedium, readonly TemplateFieldName[]>>>>
> = {
  'lesson-intro': {
    book: ['lessonNumber'],
  },
  'agenda-roadmap': {
    video: ['durationLabel'],
    book: ['durationLabel'],
  },
  'section-divider': {
    video: ['durationLabel'],
    book: ['durationLabel'],
  },
  'narrative-hook': {
    video: ['lead'],
    book: ['lead'],
  },
  'concept-definition': {
    slide: ['visual'],
    book: ['notations', 'conditions', 'visual', 'equationNumber'],
  },
  'intuition-analogy': {
    video: ['formulaLatex'],
    slide: ['visual'],
    book: ['formulaLatex', 'mappings', 'visual'],
  },
  'key-takeaway-quote': {
    slide: ['takeaways'],
    book: ['context', 'takeaways'],
  },
  'theorem-proof': {
    video: ['formulaLatex', 'theoremLabel'],
    slide: ['lead', 'proofMethod', 'visual'],
    book: ['formulaLatex', 'theoremLabel', 'proofMethod', 'visual', 'marginNotes'],
  },
  'theorem-corollary-edge': {
    video: ['formulaLatex'],
    slide: ['formulaLatex', 'visual'],
    book: ['formulaLatex', 'visual'],
  },
  'property-axioms': {
    video: ['statement'],
    slide: ['statement'],
    book: ['statement'],
  },
  'split-comparison': {
    video: ['verdict'],
    book: ['verdict'],
  },
  'pillar-grid': {},
  'visual-spotlight': {
    video: ['visual'],
    book: ['annotations', 'visual', 'figureNumber'],
  },
  'timeline-evolution': {},
  'data-story-chart': {
    video: ['insight', 'visual', 'source'],
    slide: ['visual'],
    book: ['chart', 'visual', 'metrics', 'source'],
  },
  'process-framework': {
    video: ['principle', 'limitation'],
    book: ['principle', 'limitation'],
  },
  'step-derivation': {
    video: ['problem', 'givenLatex'],
    book: ['problem', 'givenLatex'],
  },
  'code-walkthrough': {
    video: ['filename', 'complexityNote'],
    book: ['language', 'codeNotes', 'filename', 'complexityNote'],
  },
  'worked-example': {
    video: ['givenLatex', 'insight', 'visual'],
    slide: ['visual'],
    book: ['answer', 'givenLatex', 'strategy', 'insight', 'visual'],
  },
  'summary-checklist': {
    video: ['nextLesson', 'reading'],
    book: ['nextAction', 'nextLesson', 'reading'],
  },
  'closing-qa': {
    video: ['instructorRole', 'contact'],
    book: ['instructor', 'instructorRole', 'contact'],
  },
  'system-architecture': {
    video: ['specs'],
    book: ['specs'],
  },
  'function-analysis': {
    video: ['notations', 'variationTable', 'visual'],
    slide: ['formulaLatex', 'domainLatex', 'keyPoints', 'notations', 'visual'],
    book: ['domainLatex', 'keyPoints', 'notations', 'visual'],
  },
  'physics-force-diagram': {
    video: ['visual', 'figureCaption', 'steps', 'conditions'],
    slide: ['visual', 'conditions'],
    book: ['visual', 'figureCaption', 'steps', 'conditions'],
  },
  'physics-experiment-lab': {
    video: ['visual', 'formulaLatex', 'apparatus', 'scatterPlot', 'dataTable', 'circuit'],
    slide: ['visual', 'formulaLatex', 'hypothesis', 'measurements'],
    book: ['conclusion', 'hypothesis', 'apparatus', 'scatterPlot'],
  },
  'chemistry-reaction': {
    video: ['energyProfile', 'visual', 'conditions'],
    slide: ['visual', 'enthalpyLatex'],
    book: ['visual', 'conditions', 'enthalpyLatex', 'mechanismSteps'],
  },
  'chemistry-molecular': {
    video: ['atoms', 'bonds', 'bohrAtom', 'visual', 'moleculeName', 'insight'],
    slide: ['visual'],
    book: ['bohrAtom', 'visual', 'moleculeName', 'geometry', 'properties', 'insight'],
  },
  'algorithm-trace': {
    video: ['traceTable', 'visual', 'lead', 'invariant'],
    slide: ['visual', 'lead', 'invariant'],
    book: ['visual', 'timeComplexity', 'spaceComplexity', 'invariant', 'code', 'language', 'filename'],
  },
};

const LIVE_COMPUTE = 'Người trình bày đổi dữ liệu và thấy kết quả tính ngay trên slide.';

/** Thuộc tính đặc thù (mức C) của một studio và lý do studio khác không cần. */
export const TEMPLATE_NATIVE_REASONS: Readonly<
  Partial<Record<`${InterfaceMedium}/${TemplateId}`, Readonly<Partial<Record<TemplateFieldName, string>>>>>
> = {
  'slide/lesson-intro': {
    subject: 'Slide mở đầu có dải thông tin buổi học, tách khỏi mã môn.',
    level: 'Người nghe cần biết trình độ của buổi học.',
  },
  'slide/section-divider': {
    courseLabel: 'Slide chuyển mục nhắc lại tên bài giảng ở góc.',
  },
  'slide/concept-definition': {
    equationNumber: 'Để người nói gọi lại công thức ở slide sau.',
  },
  'video/theorem-proof': {
    corollaries: 'Video kể liền mạch từ chứng minh sang hệ quả trong một cảnh.',
    counterexample: 'Như hệ quả: phản ví dụ khép lại cảnh chứng minh.',
    activeIndex: 'Lời đọc chỉ vào một bước, các bước khác mờ đi.',
  },
  'slide/theorem-proof': {
    marginNotes: 'Slide có cột lề để người nói ghi thêm.',
    fastGeoPreset: LIVE_COMPUTE,
    fastGeoStepIndex: LIVE_COMPUTE,
  },
  'video/property-axioms': {
    activeIndex: 'Lời đọc chỉ vào một tính chất, các tính chất khác mờ đi.',
  },
  'slide/visual-spotlight': {
    figureNumber: 'Để người nói gọi lại hình ở slide sau.',
    diagramPreset: 'Ba sơ đồ dựng sẵn, chọn được ngay khi soạn.',
    fastGeoPreset: LIVE_COMPUTE,
    fastCalcPreset: LIVE_COMPUTE,
  },
  'slide/data-story-chart': {
    fastStatsValues: LIVE_COMPUTE,
    fastStatsCsv: LIVE_COMPUTE,
  },
  'slide/step-derivation': {
    fastCalcExpression: LIVE_COMPUTE,
  },
  'slide/worked-example': {
    fastCalcExpression: LIVE_COMPUTE,
  },
  'slide/system-architecture': {
    nodes: 'Slide đủ rộng để vẽ sơ đồ khối và cho tín hiệu chạy theo bước.',
    edges: 'Đi cùng `nodes`.',
    terminalEntries: 'Người trình bày chạy thử lệnh ngay cạnh sơ đồ.',
  },
  'slide/function-analysis': {
    plot: 'Đồ thị vẽ dần khi trình bày, có diện tích và tiệm cận.',
    fastCalcExpression: LIVE_COMPUTE,
    equationNumber: 'Để người nói gọi lại công thức ở slide sau.',
    formulaParts: 'Người trình bày rê vào từng phần của công thức.',
    formulaTerms: 'Đi cùng `formulaParts`.',
  },
  'slide/algorithm-trace': {
    frames: 'Mỗi bước bấm hiện một trạng thái của mảng, khớp dòng mã.',
    targetLabel: 'Đi cùng `frames`.',
    code: 'Slide đủ rộng để đặt mã cạnh hình.',
    language: 'Đi cùng `code`.',
    filename: 'Đi cùng `code`.',
    fastGraphDemo: LIVE_COMPUTE,
    fastGraphSource: LIVE_COMPUTE,
    fastGraphTarget: LIVE_COMPUTE,
  },
};
