import { renderKatexHtml } from '../math-label.js';
import { getCoreRenderer, type CoreRendererDomain } from '../renderers/index.js';
import {
  CANONICAL_TEMPLATE_PURPOSE_IDS,
  COMPUTE_VISUAL_CONTRACT,
  validateDomainVisualData,
} from '../schemas/index.js';
import {
  normalizeVisualText,
  resolveMediumProgress,
  resolveVisualTheme,
  type CanonicalThemeId,
  type InterfaceMedium,
  type ResolvedTheme,
} from '../theme.js';

export interface UnifiedLessonVisualBlock {
  readonly id: string;
  readonly component: string;
  readonly data: Record<string, unknown>;
  readonly caption: string;
  readonly latexFormula?: string;
  readonly slideStep?: number;
  readonly videoStartFrame?: number;
  readonly videoDurationFrames?: number;
}

export interface UnifiedLessonSpec {
  readonly id: string;
  readonly subject: CoreRendererDomain;
  readonly title: string;
  readonly templatePurpose: string;
  readonly canonicalTheme: CanonicalThemeId;
  readonly computePackages: readonly string[];
  readonly blocks: readonly UnifiedLessonVisualBlock[];
}

export interface CompiledLessonBlock {
  readonly id: string;
  readonly component: string;
  readonly data: Record<string, unknown>;
  readonly caption: string;
  readonly progress: number;
  readonly katexHtml?: string;
}

export interface CompiledMediumLesson {
  readonly lessonId: string;
  readonly subject: CoreRendererDomain;
  readonly title: string;
  readonly medium: InterfaceMedium;
  readonly theme: ResolvedTheme;
  readonly blocks: readonly CompiledLessonBlock[];
}

export interface CompileMediumOptions {
  readonly frame?: number;
  readonly currentStep?: number;
  readonly forceComplete?: boolean;
}

/**
 * 5 canonical cross-medium lesson scripts covering all 5 subjects and all 12 js-compute packages.
 */
export const CANONICAL_UNIFIED_LESSONS: readonly UnifiedLessonSpec[] = [
  {
    id: 'lesson-math-calculus-trig',
    subject: 'math',
    title: 'Khảo sát hàm bậc ba & Đường tròn lượng giác',
    templatePurpose: 'function-analysis',
    canonicalTheme: 'editorial',
    computePackages: ['fastcalc', 'fastgeo'],
    blocks: [
      {
        id: 'math-variation',
        component: 'VariationTableView',
        caption: 'Bảng biến thiên hàm số y = x³ - 3x',
        latexFormula: "y' = 3x^2 - 3 = 0 \\iff x = \\pm 1",
        slideStep: 1,
        videoStartFrame: 0,
        videoDurationFrames: 24,
        data: {
          xValues: ['-∞', '-1', '1', '+∞'],
          derivativeSigns: ['+', '0', '-', '0', '+'],
          yValues: ['-∞', '2', '-2', '+∞'],
        },
      },
      {
        id: 'math-unit-circle',
        component: 'UnitCircleView',
        caption: 'Đường tròn đơn vị tại góc θ = 60°',
        latexFormula: '\\cos 60^\\circ = \\frac{1}{2},\\; \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}',
        slideStep: 2,
        videoStartFrame: 24,
        videoDurationFrames: 24,
        data: {
          angleDeg: 60,
          showSin: true,
          showCos: true,
          showTan: true,
        },
      },
    ],
  },
  {
    id: 'lesson-physics-oscillation-quantum',
    subject: 'physics',
    title: 'Dao động điều hòa, Nhiệt học & Mức năng lượng',
    templatePurpose: 'physics-experiment-lab',
    canonicalTheme: 'blueprint',
    computePackages: [
      'fastmechanicdynamics',
      'fastthermodynamics',
      'fastelectromagnetics',
      'fastnuclearquantum',
    ],
    blocks: [
      {
        id: 'physics-spring',
        component: 'SpringOscillatorView',
        caption: 'Con lắc lò xo biên độ A = 0.1 m, chu kỳ T = 2 s',
        latexFormula: 'x(t) = A \\cos(\\omega t)',
        slideStep: 1,
        videoStartFrame: 0,
        videoDurationFrames: 30,
        data: {
          amplitude: 0.1,
          period: 2,
          massLabel: 'm',
          springConstantLabel: 'k',
        },
      },
      {
        id: 'physics-energy-levels',
        component: 'EnergyLevelView',
        caption: 'Chuyển mức năng lượng nguyên tử Hydro',
        latexFormula: 'E_n = -\\frac{13.6}{n^2}\\,\\text{eV}',
        slideStep: 2,
        videoStartFrame: 30,
        videoDurationFrames: 30,
        data: {
          levels: [
            { label: 'n = 1', energyEv: -13.6 },
            { label: 'n = 2', energyEv: -3.4 },
            { label: 'n = 3', energyEv: -1.51 },
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-chemistry-kinetics-phase',
    subject: 'chemistry',
    title: 'Cấu trúc Bohr, Giản đồ pha & Động học phản ứng',
    templatePurpose: 'chemistry-reaction',
    canonicalTheme: 'chalkboard',
    computePackages: [
      'fastgeneralchemistry',
      'fastinorganicchemistry',
      'fastorganicchemistry',
      'fastappliedchemistry',
    ],
    blocks: [
      {
        id: 'chem-bohr',
        component: 'BohrAtomView',
        caption: 'Cấu hình electron nguyên tử Carbon (Z = 6)',
        latexFormula: '1s^2 2s^2 2p^2',
        slideStep: 1,
        videoStartFrame: 0,
        videoDurationFrames: 24,
        data: {
          symbol: 'C',
          atomicNumber: 6,
          shells: [2, 4],
        },
      },
      {
        id: 'chem-kinetics',
        component: 'ReactionKineticsPlotView',
        caption: 'Động học phân hủy bậc 1 với chu kỳ bán hủy t½ = 3 s',
        latexFormula: '[A]_t = [A]_0 e^{-kt}',
        slideStep: 2,
        videoStartFrame: 24,
        videoDurationFrames: 24,
        data: {
          order: 1,
          halfLife: 3,
          series: [
            {
              label: '[A]',
              points: [
                { time: 0, concentration: 1 },
                { time: 3, concentration: 0.5 },
                { time: 6, concentration: 0.25 },
              ],
            },
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-charts-inference',
    subject: 'charts',
    title: 'Thống kê mô tả, Khoảng tin cậy & Kiểm định giả thuyết',
    templatePurpose: 'data-story-chart',
    canonicalTheme: 'editorial',
    computePackages: ['faststats'],
    blocks: [
      {
        id: 'charts-summary',
        component: 'SummaryStatsPanelView',
        caption: 'Chỉ số thống kê mô tả mẫu quan sát',
        latexFormula: '\\bar{x} = 4.25,\\; s = 1.20',
        slideStep: 1,
        videoStartFrame: 0,
        videoDurationFrames: 24,
        data: {
          stats: [
            { label: 'n', value: 30 },
            { label: 'Trung bình', value: 4.25 },
            { label: 'Độ lệch chuẩn', value: 1.2 },
          ],
          divisor: 'n-1',
        },
      },
      {
        id: 'charts-ci',
        component: 'ConfidenceIntervalPlotView',
        caption: 'Khoảng tin cậy 95% so với giá trị tham chiếu H₀',
        latexFormula: '\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}',
        slideStep: 2,
        videoStartFrame: 24,
        videoDurationFrames: 24,
        data: {
          referenceValue: 0,
          intervals: [
            { label: 'Nhóm A', estimate: 1.2, lower: 0.4, upper: 2.0 },
            { label: 'Nhóm B', estimate: -0.3, lower: -1.1, upper: 0.5 },
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-code-algorithm-trace',
    subject: 'code',
    title: 'Theo dõi vết thực thi & Đối chiếu mã thuật toán',
    templatePurpose: 'algorithm-trace',
    canonicalTheme: 'modern',
    computePackages: ['fastgraph'],
    blocks: [
      {
        id: 'code-diff',
        component: 'CodeDiffView',
        caption: 'Tối ưu điều kiện dừng trong hàm tìm kiếm',
        latexFormula: 'T(n) = \\mathcal{O}(\\log n)',
        slideStep: 1,
        videoStartFrame: 0,
        videoDurationFrames: 24,
        data: {
          lines: [
            { type: 'remove', text: 'while (lo < hi) {' },
            { type: 'add', text: 'while (lo <= hi) {' },
          ],
        },
      },
      {
        id: 'code-trace',
        component: 'TraceTableView',
        caption: 'Bảng vết từng bước chạy thuật toán',
        slideStep: 2,
        videoStartFrame: 24,
        videoDurationFrames: 24,
        data: {
          columns: ['step', 'lo', 'hi'],
          steps: [
            { step: 1, values: { step: 1, lo: 0, hi: 7 } },
            { step: 2, values: { step: 2, lo: 4, hi: 7 } },
          ],
        },
      },
    ],
  },
];

/**
 * Validate a unified lesson specification against template purposes, compute packages, core renderers, and JSON schemas.
 */
export function validateUnifiedLesson(
  lesson: UnifiedLessonSpec,
): { readonly ok: boolean; readonly errors: readonly string[] } {
  const errors: string[] = [];

  if (!CANONICAL_TEMPLATE_PURPOSE_IDS.includes(lesson.templatePurpose)) {
    errors.push(`templatePurpose "${lesson.templatePurpose}" không hợp lệ`);
  }
  for (const pkg of lesson.computePackages) {
    if (!COMPUTE_VISUAL_CONTRACT.computePackages.includes(pkg)) {
      errors.push(`computePackage "${pkg}" không thuộc COMPUTE_VISUAL_CONTRACT`);
    }
  }
  if (lesson.blocks.length === 0) {
    errors.push('kịch bản phải có ít nhất 1 block');
  }
  for (const block of lesson.blocks) {
    if (!getCoreRenderer(block.component)) {
      errors.push(`thiếu core renderer cho "${block.component}"`);
    }
    const check = validateDomainVisualData(block.component, block.data);
    if (!check.ok) {
      errors.push(`block "${block.id}" (${block.component}): ${check.errors.join('; ')}`);
    }
  }

  return { ok: errors.length === 0, errors };
}

/**
 * Compile one canonical lesson into medium-specific theme tokens, progress, normalized captions, and KaTeX HTML.
 */
export function compileLessonForMedium(
  lesson: UnifiedLessonSpec,
  medium: InterfaceMedium,
  options: CompileMediumOptions = {},
): CompiledMediumLesson {
  const theme = resolveVisualTheme({ theme: lesson.canonicalTheme, medium });
  const blocks: CompiledLessonBlock[] = lesson.blocks.map((block) => {
    const progress = options.forceComplete
      ? 1
      : resolveMediumProgress({
          medium,
          animateOnStep: medium === 'slide',
          step: block.slideStep ?? 1,
          currentStep: options.currentStep ?? 1,
          frame: options.frame ?? 24,
          startFrame: block.videoStartFrame ?? 0,
          durationFrames: block.videoDurationFrames ?? 24,
        });

    return {
      id: block.id,
      component: block.component,
      data: block.data,
      caption: normalizeVisualText(block.caption),
      progress,
      ...(block.latexFormula ? { katexHtml: renderKatexHtml(block.latexFormula) } : {}),
    };
  });

  return {
    lessonId: lesson.id,
    subject: lesson.subject,
    title: normalizeVisualText(lesson.title),
    medium,
    theme,
    blocks,
  };
}
