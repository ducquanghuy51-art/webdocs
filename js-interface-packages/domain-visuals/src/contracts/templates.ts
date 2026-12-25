/**
 * Hợp đồng 28 template (guide-008, mục 6): kiểu props, hồ sơ 9 phần và phép kiểm.
 *
 * Kiểu props suy ra từ `TEMPLATE_DATA_FIELDS` và `TemplateFieldTypes`, không khai lại ở đây.
 * Dữ liệu có cấu trúc (biểu đồ, bảng biến thiên, phân tử…) giữ nguyên cấu trúc; template vẽ bằng
 * hình trong `domain-visuals`.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer/theme';
import { CANONICAL_TEMPLATE_PURPOSES } from '../schemas/index.js';
import type { ContractIssue } from './checks.js';
import type { LayoutGroupId } from './layouts.js';
import { MEDIUM_PREFIX, type InterfaceMedium } from './naming.js';
import { checkShape, hasReadableText, listOf, type ValueShape } from './shapes.js';
import {
  TEMPLATE_FIELD_SHAPES,
  TEMPLATE_FIELDS,
  type EnergyProfileData,
  type TemplateFieldName,
  type TemplateFieldTypes,
} from './template-content.js';
import { TEMPLATE_DATA_FIELDS, TEMPLATE_RESERVED_FIELDS, type StudioFields, type TemplateId } from './template-fields.js';

type StudioSpec<M extends InterfaceMedium, Id extends TemplateId> = (typeof TEMPLATE_DATA_FIELDS)[Id][M];
type RequiredField<M extends InterfaceMedium, Id extends TemplateId> = StudioSpec<M, Id>['required'][number];
type OptionalField<M extends InterfaceMedium, Id extends TemplateId> = StudioSpec<M, Id>['optional'][number];
export type TemplateFieldOf<M extends InterfaceMedium, Id extends TemplateId> = RequiredField<M, Id> | OptionalField<M, Id>;

/** Dữ liệu riêng của một template ở một studio. */
export type TemplateData<M extends InterfaceMedium, Id extends TemplateId> = {
  readonly [K in RequiredField<M, Id>]: TemplateFieldTypes[K];
} & {
  readonly [K in OptionalField<M, Id>]?: TemplateFieldTypes[K];
};

export function templateFieldNames(medium: InterfaceMedium, id: TemplateId): Required<StudioFields> {
  const spec: StudioFields = TEMPLATE_DATA_FIELDS[id][medium];
  return { anyOf: [], ...spec };
}

// ── Kiểu gốc ─────────────────────────────────────────────────────────────

/** Bốn phần chung; mỗi phần chỉ có một tên ở cả ba studio. */
export interface TemplateBaseProps {
  /** Dòng chữ nhỏ trên tiêu đề. */
  readonly eyebrow?: string;
  readonly title: string;
  readonly subtitle?: string;
  /** Ghi chú cuối khung. Nguồn trích dẫn ở slide dùng `source`. */
  readonly footer?: ReactNode;
}

export interface VideoTemplateBaseProps extends TemplateBaseProps {
  /** Các ý ngắn hiện lần lượt ở chân khung. */
  readonly highlights?: readonly string[];
  /** Một dòng ghi chú ở chân khung. */
  readonly caption?: string;
  readonly showProgressBar?: boolean;
  /** Chỉ hiện từng này mục; phần còn lại ghi "+n". */
  readonly maxItems?: number;
  /** Nền của vùng nội dung: `read` trong suốt, `operate` thẻ nổi, `persuade` thẻ viền nhấn. */
  readonly surfaceMode?: 'read' | 'operate' | 'persuade';
  /** `minimal` ẩn dòng nhỏ và thanh tiến độ; `immersive` ẩn cả đầu và chân khung. */
  readonly chromeVariant?: 'standard' | 'minimal' | 'immersive';
  readonly density?: 'dense' | 'standard' | 'spacious';
  /** `center` căn giữa phần đầu và nâng nội dung lên tâm thị giác. */
  readonly headerAlign?: 'left' | 'center';
  /** Nâng nội dung lên tâm thị giác mà không căn giữa phần đầu. */
  readonly opticalCenterLift?: boolean;
  /** Số khung hình chờ trước khi vào. */
  readonly delayFrames?: number;
  /** Số khung hình lệch nhau giữa hai mục kế tiếp. */
  readonly staggerFrames?: number;
  /** Số khung hình giữ yên ở cuối; không dưới `MIN_HOLD_FRAMES`. */
  readonly holdFrames?: number;
  readonly style?: CSSProperties;
  /** Nội dung thêm bên dưới phần chính. */
  readonly children?: ReactNode;
}

export interface SlideTemplateBaseProps extends TemplateBaseProps {
  /** Đổi theme cho riêng slide này; bỏ trống thì theo cả bộ slide. */
  readonly theme?: CanonicalThemeId;
  /** Mã mục ở góc trên bên phải, đối diện `eyebrow`. */
  readonly sectionCode?: string;
  /** Nguồn trích dẫn ở chân slide. */
  readonly source?: string;
  /** Nhãn chủ đề ở chân slide, đối diện `source`. */
  readonly sectionTag?: string;
}

export interface BookTemplateBaseProps extends TemplateBaseProps {
  /** Mã neo để liên kết tới mục này; duy nhất trong một trang. */
  readonly anchorId: string;
  /** Các ý ngắn ở chân mục. */
  readonly highlights?: readonly string[];
  /** Một dòng ghi chú ở chân mục. */
  readonly caption?: string;
  readonly style?: CSSProperties;
  /** Nội dung viết tiếp bên trong mục. */
  readonly children?: ReactNode;
}

export interface TemplateBasePropsMap {
  readonly video: VideoTemplateBaseProps;
  readonly slide: SlideTemplateBaseProps;
  readonly book: BookTemplateBaseProps;
}

/** Đổi nhãn của từng khối trên slide, ví dụ `{ objectives: 'Sau buổi học' }`. */
export type SlideHeadings<Id extends TemplateId> = Readonly<Partial<Record<TemplateFieldOf<'slide', Id>, string>>>;

const TEXT: ValueShape = { type: 'text' };
const NODE: ValueShape = { type: 'node' };
const NUMBER: ValueShape = { type: 'number' };
const BOOLEAN: ValueShape = { type: 'boolean' };
const option = (...options: readonly string[]): ValueShape => ({ type: 'option', options });

const COMMON_BASE = { eyebrow: TEXT, title: TEXT, subtitle: TEXT, footer: NODE };

const BASE_SHAPES: { readonly [M in InterfaceMedium]: Readonly<Record<keyof TemplateBasePropsMap[M], ValueShape>> } = {
  video: {
    ...COMMON_BASE,
    highlights: listOf(TEXT),
    caption: TEXT,
    showProgressBar: BOOLEAN,
    maxItems: NUMBER,
    surfaceMode: option('read', 'operate', 'persuade'),
    chromeVariant: option('standard', 'minimal', 'immersive'),
    density: option('dense', 'standard', 'spacious'),
    headerAlign: option('left', 'center'),
    opticalCenterLift: BOOLEAN,
    delayFrames: NUMBER,
    staggerFrames: NUMBER,
    holdFrames: NUMBER,
    style: NODE,
    children: NODE,
  },
  slide: {
    ...COMMON_BASE,
    theme: option('editorial', 'modern', 'blueprint', 'chalkboard'),
    sectionCode: TEXT,
    sectionTag: TEXT,
    source: TEXT,
  },
  book: {
    ...COMMON_BASE,
    anchorId: { type: 'raw' },
    highlights: listOf(TEXT),
    caption: TEXT,
    style: NODE,
    children: NODE,
  },
};

/** Thuộc tính kiểu gốc của từng studio. */
export const TEMPLATE_BASE_PROP_NAMES: Readonly<Record<InterfaceMedium, readonly string[]>> = {
  video: Object.keys(BASE_SHAPES.video),
  slide: [...Object.keys(BASE_SHAPES.slide), 'headings'],
  book: Object.keys(BASE_SHAPES.book),
};

/** Template không có tiêu đề: câu trích là điểm nhấn duy nhất của trang. */
const UNTITLED_TEMPLATES = ['slide/key-takeaway-quote'] as const;
type UntitledTemplate = (typeof UNTITLED_TEMPLATES)[number];
const hasTitle = (medium: InterfaceMedium, id: TemplateId) =>
  !(UNTITLED_TEMPLATES as readonly string[]).includes(`${medium}/${id}`);

/** Props công khai của một template, ví dụ `TemplateProps<'video', 'concept-definition'>`. */
export type TemplateProps<M extends InterfaceMedium, Id extends TemplateId> = (`${M}/${Id}` extends UntitledTemplate
  ? Omit<TemplateBasePropsMap[M], 'title' | 'subtitle'>
  : TemplateBasePropsMap[M]) &
  TemplateData<M, Id> &
  (M extends 'slide' ? { readonly headings?: SlideHeadings<Id> } : unknown);

const TEMPLATE_SUFFIX = { video: 'Scene', slide: 'Template', book: 'Section' } as const;

/** `concept-definition` → `VideoConceptDefinitionScene`, `SlideConceptDefinitionTemplate`, `BookConceptDefinitionSection`. */
export function templateComponentName(medium: InterfaceMedium, id: TemplateId): string {
  const purpose = CANONICAL_TEMPLATE_PURPOSES.find((item) => item.id === id);
  if (!purpose) throw new Error(`Không có template "${id}" trong danh mục.`);
  return `${MEDIUM_PREFIX[medium]}${purpose.pascalName}${TEMPLATE_SUFFIX[medium]}`;
}

// ── Luật riêng theo phương tiện ──────────────────────────────────────────

/** Giữ hình cuối ít nhất chừng này khung hình (guide-008, mục 6.4). */
export const MIN_HOLD_FRAMES = 45;

export const MEDIUM_CANVAS = {
  video: { width: 1920, height: 1080, formats: ['16:9', '9:16', '4:5', '1:1'] },
  slide: { width: 1280, height: 720, formats: ['16:9', '4:3'] },
  book: { measureCh: 65, formats: ['web', 'tablet', 'mobile', 'a4'] },
} as const;
export type MediumFormat<M extends InterfaceMedium> = (typeof MEDIUM_CANVAS)[M]['formats'][number];

export interface VideoTemplateRules {
  readonly enterFrames: number;
  readonly holdFrames: number;
  readonly exitFrames: number;
  readonly reducedMotion: 'final-frame';
}

export interface SlideTemplateRules<TProps> {
  /** Tổng số bước; 1 nghĩa là hiện đủ ngay. Dùng hàm khi số bước theo dữ liệu, ví dụ mỗi mục một bước. */
  readonly steps: number | ((props: TProps) => number);
  /** Đọc được gì ở bước đầu và bước cuối. */
  readonly firstStepVi: string;
  readonly lastStepVi: string;
  readonly reducedMotion: 'all-steps';
}

export interface BookTemplateRules {
  /** `keep-together`: không cắt đôi khi in. `between-items`: chỉ ngắt giữa hai mục. */
  readonly pageBreak: 'keep-together' | 'between-items';
}

export interface TemplateRulesMap<TProps> {
  readonly video: VideoTemplateRules;
  readonly slide: SlideTemplateRules<TProps>;
  readonly book: BookTemplateRules;
}

// ── Hồ sơ 9 phần ─────────────────────────────────────────────────────────

export interface CapacityRange {
  readonly min: number;
  readonly ideal: number;
  readonly max: number;
}

export interface FieldCapacity {
  /** Số mục của một danh sách. */
  readonly items?: CapacityRange;
  /** Số ký tự của trường chữ, hoặc của chữ dài nhất trong các mục. Không dùng cho công thức. */
  readonly characters?: CapacityRange;
  /** Số dòng; chỉ dùng cho mã nguồn. */
  readonly lines?: CapacityRange;
}

export interface TemplateSamples<TProps> {
  /** Một bài thật, đúng khoa học, bằng tiếng Việt. */
  readonly typical: TProps;
  /** Gần mức tối thiểu của mọi sức chứa nó dùng tới. */
  readonly shortest: TProps;
  /** Gần mức tối đa của mọi sức chứa nó dùng tới, có đủ các trường tùy chọn. */
  readonly longest: TProps;
}

interface MdxAndJsx {
  readonly mdx: string;
  readonly jsx: string;
}
export interface TemplateDocsMap {
  readonly video: MdxAndJsx;
  readonly slide: MdxAndJsx;
  /** Trình biên dịch sách không nhận thẻ `Book*Section`; template sách chỉ dùng được bằng JSX. */
  readonly book: { readonly jsx: string; readonly mdx?: undefined };
}

export interface TemplateProfile<M extends InterfaceMedium, Id extends TemplateId> {
  readonly id: Id;
  readonly medium: M;
  /** 1. Người học hiểu điều gì sau khung này, trong một câu. */
  readonly purposeVi: string;
  /** 2. Khai báo theo luật riêng của phương tiện. */
  readonly rules: TemplateRulesMap<TemplateProps<M, Id>>[M];
  /** 3. Ý nghĩa từng trường dữ liệu riêng trong template này. */
  readonly fields: Readonly<Record<TemplateFieldOf<M, Id>, string>>;
  /** 4. Sức chứa: tiêu đề, phụ đề và mọi trường có chữ, kể cả trường tùy chọn. */
  readonly capacity: Readonly<Partial<Record<TemplateFieldOf<M, Id> | 'title' | 'subtitle', FieldCapacity>>>;
  /** 5. Khi quá tải: rút gọn, chia khung hoặc báo lỗi. */
  readonly overflow: { readonly strategy: 'condense' | 'split' | 'error'; readonly noteVi: string };
  /** 6. Điểm nhấn duy nhất. */
  readonly focalPoint: { readonly field: TemplateFieldOf<M, Id> | 'title'; readonly reasonVi: string };
  /** 7. Bố cục. */
  readonly layout: LayoutGroupId;
  /** 8. Dữ liệu mẫu. */
  readonly samples: TemplateSamples<TemplateProps<M, Id>>;
  /** 9. Tài liệu. Bảng props sinh từ `fields` và `TEMPLATE_FIELDS`. */
  readonly docs: TemplateDocsMap[M];
}

/** Bộ hồ sơ đủ 28 template của một studio. */
export type TemplateProfileSet<M extends InterfaceMedium> = {
  readonly [Id in TemplateId]: TemplateProfile<M, Id>;
};

/** Độ dài phần chữ hiện ra; bỏ dấu nhấn `==` và công thức `$…$`, vì độ dài mã không phản ánh bề rộng. */
function visibleLength(text: string): number {
  return Array.from(text.replace(/\$\$?[^$]*\$\$?/g, '').replaceAll('==', '').normalize('NFC')).length;
}

function longestText(value: unknown): number {
  if (typeof value === 'string') return visibleLength(value);
  if (Array.isArray(value)) return Math.max(0, ...value.map(longestText));
  if (typeof value !== 'object' || value === null) return 0;
  return Math.max(
    0,
    ...Object.entries(value)
      .filter(([key]) => key !== 'id' && !/latex$/i.test(key))
      .map(([, item]) => longestText(item)),
  );
}

const isMissing = (value: unknown) =>
  value === undefined || value === null || value === false || value === '' || (Array.isArray(value) && value.length === 0);

/** Các trường chỉ có nghĩa khi đi cùng nhau. */
const PAIRED_FIELDS: readonly (readonly [TemplateFieldName, TemplateFieldName])[] = [['fastGraphSource', 'fastGraphTarget']];

/**
 * Kiểm props truyền vào một template: tên lạ, thiếu trường, sai dạng (kể cả trong mục con),
 * chữ và công thức viết lẫn nhau. Truyền thêm `capacity` để kiểm sức chứa.
 */
export function checkTemplateProps(
  medium: InterfaceMedium,
  id: TemplateId,
  props: Readonly<Record<string, unknown>>,
  capacity: Readonly<Record<string, FieldCapacity | undefined>> = {},
): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  const { required, optional, anyOf } = templateFieldNames(medium, id);
  const dataFields: readonly string[] = [...required, ...optional];
  const reserved: readonly string[] = TEMPLATE_RESERVED_FIELDS[id][medium] ?? [];
  const baseShapes: Readonly<Record<string, ValueShape>> = BASE_SHAPES[medium];

  const titled = hasTitle(medium, id);
  for (const name of [...(titled ? ['title'] : []), ...(medium === 'book' ? ['anchorId'] : []), ...required]) {
    if (isMissing(props[name])) issues.push({ path: name, message: 'Trường bắt buộc đang thiếu hoặc trống.' });
  }
  if (anyOf.length > 0 && anyOf.every((name) => isMissing(props[name]))) {
    issues.push({ path: anyOf[0], message: `Cần ít nhất một trong: ${anyOf.join(', ')}.` });
  }
  for (const [first, second] of PAIRED_FIELDS) {
    if (isMissing(props[first]) !== isMissing(props[second])) {
      const [absent, present] = isMissing(props[first]) ? [first, second] : [second, first];
      issues.push({ path: absent, message: `Phải đi cùng ${present}.` });
    }
  }

  for (const [name, value] of Object.entries(props)) {
    const isData = dataFields.includes(name);
    const isBase = TEMPLATE_BASE_PROP_NAMES[medium].includes(name) && (titled || (name !== 'title' && name !== 'subtitle'));
    if (!isData && !isBase) {
      issues.push({
        path: name,
        message: reserved.includes(name)
          ? `"${name}" mới là tên dành sẵn; template "${id}" ở ${medium} chưa hiển thị nội dung này.`
          : `Template "${id}" ở ${medium} không có thuộc tính này.`,
      });
      continue;
    }
    if (isMissing(value)) continue;
    if (name === 'headings') issues.push(...checkHeadings(value, dataFields));
    else checkShape(issues, value, isData ? TEMPLATE_FIELD_SHAPES[name as TemplateFieldName] : baseShapes[name], name);

    const limits = capacity[name];
    if (limits?.items && Array.isArray(value)) {
      issues.push(...compareCapacity(value.length, limits.items, name, 'mục'));
    }
    if (limits?.lines && typeof value === 'string') {
      issues.push(...compareCapacity(countLines(value), limits.lines, name, 'dòng'));
    }
    if (limits?.characters) {
      issues.push(...compareCapacity(longestText(value), limits.characters, name, 'ký tự'));
    }
  }
  if (issues.length === 0 && dataFields.includes('energyProfile') && !isMissing(props.energyProfile)) {
    issues.push(...checkEnergyProfile(props.energyProfile as EnergyProfileData, 'energyProfile'));
  }
  return issues;
}

function checkHeadings(value: unknown, dataFields: readonly string[]): ContractIssue[] {
  const issues: ContractIssue[] = [];
  const fields = Object.fromEntries(dataFields.map((name) => [name, { ...TEXT, optional: true }]));
  checkShape(issues, value, { type: 'object', fields }, 'headings');
  return issues;
}

/** Ea tính từ mức chất đầu; nhầm với mức tuyệt đối của đỉnh thì đỉnh bị vẽ cao gấp nhiều lần. */
function checkEnergyProfile(data: EnergyProfileData, path: string): ContractIssue[] {
  const { reactantsEnergy, activationEnergy, catalyzedActivationEnergy, productsEnergy, activationLabel } = data;
  const at = `${path}.activationEnergy`;
  if (activationEnergy <= 0 || reactantsEnergy + activationEnergy < productsEnergy) {
    return [{ path: at, message: 'Đỉnh năng lượng phải cao hơn cả chất đầu và sản phẩm.' }];
  }
  if (catalyzedActivationEnergy !== undefined) {
    const lowest = Math.max(0, productsEnergy - reactantsEnergy);
    if (!(catalyzedActivationEnergy > lowest && catalyzedActivationEnergy < activationEnergy)) {
      return [
        {
          path: `${path}.catalyzedActivationEnergy`,
          message: `Xúc tác phải làm giảm Ea: cần lớn hơn ${lowest} và nhỏ hơn ${activationEnergy}, đang là ${catalyzedActivationEnergy}. Ea tính từ mức chất đầu.`,
        },
      ];
    }
  }
  const printed = activationLabel?.match(/\d+(?:[.,]\d+)?/g)?.map((text) => Number(text.replace(',', '.'))) ?? [];
  if (printed.length > 0 && !printed.some((value) => Math.abs(value - activationEnergy) <= activationEnergy * 0.01)) {
    return [
      { path: at, message: `Nhãn ghi "${activationLabel}" nhưng dữ liệu là ${activationEnergy}. Ea tính từ mức chất đầu, không phải mức của đỉnh.` },
    ];
  }
  return [];
}

const countLines = (code: string) => code.trimEnd().split('\n').length;

function compareCapacity(actual: number, { min, max }: CapacityRange, path: string, unit: string): ContractIssue[] {
  if (actual >= min && actual <= max) return [];
  return [{ path, message: `Có ${actual} ${unit}, sức chứa từ ${min} đến ${max}.` }];
}

/** Phần của khoảng sức chứa còn coi là "gần" một đầu. */
const NEAR_LIMIT = 0.2;

/** Mẫu ngắn nhất và dài nhất phải thật sự chạm hai đầu, nếu không thì chưa thử được sức chứa. */
function checkSampleReach(
  sample: Readonly<Record<string, unknown>>,
  capacity: Readonly<Record<string, FieldCapacity | undefined>>,
  end: 'shortest' | 'longest',
  mustHave: readonly string[],
): ContractIssue[] {
  const issues: ContractIssue[] = [];
  for (const [name, limits] of Object.entries(capacity)) {
    const value = sample[name];
    if (isMissing(value)) {
      if (end === 'longest' && mustHave.includes(name)) {
        issues.push({ path: name, message: 'Mẫu dài nhất phải có cả trường tùy chọn này.' });
      }
      continue;
    }
    const measured: readonly (readonly [number | undefined, CapacityRange | undefined, string])[] = [
      [Array.isArray(value) ? value.length : undefined, limits?.items, 'mục'],
      [typeof value === 'string' ? countLines(value) : undefined, limits?.lines, 'dòng'],
      [longestText(value), limits?.characters, 'ký tự'],
    ];
    for (const [actual, range, unit] of measured) {
      if (actual === undefined || !range) continue;
      const slack = (range.max - range.min) * NEAR_LIMIT;
      if (end === 'shortest' ? actual > range.min + slack : actual < range.max - slack) {
        const target = end === 'shortest' ? `tối thiểu ${range.min}` : `tối đa ${range.max}`;
        issues.push({ path: name, message: `Có ${actual} ${unit}, chưa gần mức ${target}.` });
      }
    }
  }
  return issues;
}

/** Ba mẫu chỉ khác nhau khi dữ liệu khác nhau; phần tử React không tính. */
const sampleKey = (sample: unknown) =>
  JSON.stringify(sample, (_, value: unknown) =>
    typeof value === 'object' && value !== null && '$$typeof' in value ? '[React]' : value,
  );

/** Kiểm hồ sơ đủ và khớp với chính nó (TPL-1). Danh sách rỗng nghĩa là đạt. */
export function validateTemplateProfile<M extends InterfaceMedium, Id extends TemplateId>(
  profile: TemplateProfile<M, Id>,
): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  const requireText = (value: string | undefined, path: string) => {
    if (!value?.trim()) issues.push({ path, message: 'Đang bỏ trống.' });
  };
  const { required, optional, anyOf } = templateFieldNames(profile.medium, profile.id);
  const capacity = profile.capacity as Readonly<Record<string, FieldCapacity | undefined>>;
  const fieldNotes = profile.fields as Readonly<Record<string, string | undefined>>;

  requireText(profile.purposeVi, 'purposeVi');
  requireText(profile.overflow.noteVi, 'overflow.noteVi');
  requireText(profile.focalPoint.reasonVi, 'focalPoint.reasonVi');
  for (const name of [...required, ...optional]) requireText(fieldNotes[name], `fields.${name}`);

  // Hình và công thức tự co theo khung nên không cần sức chứa.
  const measured = [...required, ...optional].filter((name) => {
    const { kind } = TEMPLATE_FIELDS[name];
    return name === 'code' || kind === 'list' || ((kind === 'text' || kind === 'item') && hasReadableText(TEMPLATE_FIELD_SHAPES[name]));
  });
  const needed: [string, readonly (keyof FieldCapacity)[]][] = [
    ...(hasTitle(profile.medium, profile.id) ? ['title', 'subtitle'] : []).map((name): [string, readonly (keyof FieldCapacity)[]] => [
      name,
      ['characters'],
    ]),
    ...measured.map((name): [string, readonly (keyof FieldCapacity)[]] => {
      if (name === 'code') return [name, ['lines']];
      const characters = hasReadableText(TEMPLATE_FIELD_SHAPES[name]) ? (['characters'] as const) : [];
      return [name, TEMPLATE_FIELDS[name].kind === 'list' ? ['items', ...characters] : characters];
    }),
  ];
  for (const [name, units] of needed) {
    const limits = capacity[name];
    if (!limits) issues.push({ path: `capacity.${name}`, message: `Chưa khai báo sức chứa (${units.join(', ')}).` });
    else {
      for (const unit of units.filter((item) => !limits[item])) {
        issues.push({ path: `capacity.${name}.${unit}`, message: 'Chưa khai báo sức chứa.' });
      }
    }
  }
  for (const [name, limits] of Object.entries(capacity)) {
    for (const [unit, range] of Object.entries(limits ?? {}) as [string, CapacityRange][]) {
      if (!(range.min <= range.ideal && range.ideal <= range.max && range.min >= 0)) {
        issues.push({ path: `capacity.${name}.${unit}`, message: 'Cần thứ tự: tối thiểu ≤ đẹp nhất ≤ tối đa.' });
      }
    }
  }

  if (profile.medium === 'video') {
    const { holdFrames } = profile.rules as VideoTemplateRules;
    if (!(holdFrames >= MIN_HOLD_FRAMES)) {
      issues.push({ path: 'rules.holdFrames', message: `Giữ hình cuối ${holdFrames} khung hình, cần từ ${MIN_HOLD_FRAMES}.` });
    }
  } else if (profile.medium === 'slide') {
    const rules = profile.rules as SlideTemplateRules<TemplateProps<M, Id>>;
    const { steps } = rules;
    const totals =
      typeof steps === 'function' ? Object.values(profile.samples as TemplateSamples<TemplateProps<M, Id>>).map(steps) : [steps];
    const wrong = totals.find((total) => !Number.isInteger(total) || total < 1);
    if (wrong !== undefined) {
      issues.push({ path: 'rules.steps', message: `Số bước phải là số nguyên từ 1, đang là ${wrong}.` });
    }
    requireText(rules.firstStepVi, 'rules.firstStepVi');
    requireText(rules.lastStepVi, 'rules.lastStepVi');
  }

  const samples = profile.samples as unknown as Readonly<Record<keyof TemplateSamples<unknown>, Readonly<Record<string, unknown>>>>;
  const keys = [sampleKey(samples.typical), sampleKey(samples.shortest), sampleKey(samples.longest)];
  (['typical', 'shortest', 'longest'] as const).forEach((name, index) => {
    if (keys.indexOf(keys[index]) !== index) {
      issues.push({ path: `samples.${name}`, message: 'Trùng với một mẫu khác.' });
    }
  });
  // Các trường thay thế nhau (`anyOf`) không thể cùng có mặt trong một mẫu.
  const mustHave = measured.filter((name) => !anyOf.includes(name));
  for (const name of ['typical', 'shortest', 'longest'] as const) {
    const found = [
      ...checkTemplateProps(profile.medium, profile.id, samples[name], capacity),
      ...(name === 'typical' ? [] : checkSampleReach(samples[name], capacity, name, mustHave)),
    ];
    issues.push(...found.map((item) => ({ ...item, path: `samples.${name}.${item.path}` })));
  }

  const component = templateComponentName(profile.medium, profile.id);
  const docs: { readonly mdx?: string; readonly jsx: string } = profile.docs;
  if (profile.medium !== 'book') {
    requireText(docs.mdx, 'docs.mdx');
  } else if (docs.mdx !== undefined) {
    issues.push({ path: 'docs.mdx', message: 'Trình biên dịch sách không nhận thẻ template; chỉ ghi ví dụ JSX.' });
  }
  if (!docs.jsx.includes(`<${component}`)) {
    issues.push({ path: 'docs.jsx', message: `Ví dụ phải dùng <${component}>.` });
  }
  return issues;
}
