/** Hồ sơ 9 phần của một hình chuyên ngành (guide-008, mục 5.1). */
import type { FastComputePackageId } from '@webdocs/scene-renderer';
import type { CoreRendererDomain } from '../renderers/index.js';
import type { ContractIssue } from './checks.js';
import { checkLabelsInFrame, type DrawnFigure } from './science.js';
import { MEDIUMS, domainVisualComponentName, type InterfaceMedium } from './naming.js';

export type DomainSubject = CoreRendererDomain;

export interface DomainVisualIdentity {
  /** Trùng `id` trong danh mục, luôn kết thúc bằng `View`. */
  readonly id: `${string}View`;
  readonly nameVi: string;
  readonly subject: DomainSubject;
  readonly topicVi: string;
  /** Một câu: người học hiểu điều gì khi nhìn hình này. */
  readonly purposeVi: string;
}

interface PropDocBase {
  readonly descriptionVi: string;
  /** Giá trị hợp lệ, viết cho người soạn. Ví dụ: "số nguyên từ 1 đến 20". */
  readonly validVi: string;
  /** Đơn vị đo; bỏ trống khi đại lượng không có đơn vị. */
  readonly unit?: string;
  /** Kiểu dữ liệu, viết cho người soạn. Ví dụ: "danh sách nhóm". */
  readonly type: string;
}

/** Đúng với cả `any` lẫn `unknown`. */
type IsLoose<T> = unknown extends T ? true : false;
/** Phần tử của danh sách, kể cả danh sách lồng nhau; kiểu khác giữ nguyên. */
type ItemOf<T> = T extends readonly (infer U)[] ? ItemOf<U> : T;
type ObjectPart<T> = T extends (...args: never[]) => unknown ? never : T extends object ? T : never;
type KeysOf<T> = T extends unknown ? keyof T : never;
type ValueOf<T, K extends PropertyKey> = T extends unknown ? (K extends keyof T ? T[K] : never) : never;
/** Ra `boolean` khi thuộc tính bắt buộc ở dạng này nhưng không có ở dạng khác. */
type IsRequired<T, K extends PropertyKey> = T extends unknown
  ? K extends keyof T
    ? undefined extends T[K]
      ? false
      : true
    : false
  : never;
type IsSame<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;

/** Mục con là đối tượng thì phải mô tả tiếp từng thuộc tính; cây lặp lại chính nó thì ghi `'recursive'`. */
type NestedDocs<TItem, TParent> = [TItem] extends [never]
  ? { readonly fields?: undefined }
  : IsSame<TItem, TParent> extends true
    ? { readonly fields: 'recursive' }
    : { readonly fields: DomainPropDocs<TItem> };

/**
 * Mỗi thuộc tính, kể cả trong mục con, có đúng một mục tài liệu.
 * Thuộc tính kiểu `any` hoặc `unknown` ở bất kỳ tầng nào đều không khai báo được.
 */
export type DomainPropDocs<TProps> = {
  readonly [K in KeysOf<TProps>]-?: IsLoose<ItemOf<ValueOf<TProps, K>>> extends true
    ? never
    : PropDocBase & { readonly required: IsRequired<TProps, K> } & NestedDocs<
          ObjectPart<ItemOf<NonNullable<ValueOf<TProps, K>>>>,
          TProps
        >;
};

/** Mục tài liệu khi không còn biết kiểu dữ liệu của hình. */
export interface DomainPropDoc extends PropDocBase {
  readonly required: boolean;
  readonly fields?: Readonly<Record<string, DomainPropDoc>> | 'recursive';
}

interface RuleStatement {
  readonly id: string;
  readonly statementVi: string;
}
type DataCheck<TProps> = (data: TProps) => readonly ContractIssue[];
type DrawingCheck<TProps> = (drawing: DrawnFigure, data: TProps) => readonly ContractIssue[];

/**
 * Một điều luôn phải đúng về khoa học. `check` xem dữ liệu đã qua `validate`;
 * `checkDrawing` xem số đo của hình đã vẽ, cho những lỗi chỉ thấy khi nhìn hình (vẽ sai góc, sai tỷ lệ).
 */
export type ScienceRule<TProps> = RuleStatement &
  (
    | { readonly check: DataCheck<TProps>; readonly checkDrawing?: DrawingCheck<TProps> }
    | { readonly check?: undefined; readonly checkDrawing: DrawingCheck<TProps> }
  );

export interface ComputeSource {
  /** Để trống khi hình chỉ trình bày dữ liệu người soạn nhập. */
  readonly packages: readonly FastComputePackageId[];
  /** Đại lượng nào lấy từ gói tính toán, đại lượng nào do người soạn nhập. */
  readonly noteVi: string;
}

export interface DomainVisualSamples<TProps> {
  readonly typical: TProps;
  /** Trường hợp ở biên: ít nhất, nhiều nhất hoặc dễ vỡ nhất. */
  readonly edge: TProps;
  /** Dữ liệu cố ý sai và những trường phải bị nêu tên. */
  readonly invalid: { readonly input: unknown; readonly expectedPaths: readonly string[] };
}

export const REVEAL_MILESTONES = [0, 25, 75, 100] as const;
export type RevealMilestone = (typeof REVEAL_MILESTONES)[number];

/** Tên các phần (thuộc tính `data-part` trong hình) đã nhìn thấy ở từng mốc phần trăm. */
export type RevealPlan = Readonly<Record<RevealMilestone, readonly string[]>>;

export interface UsageExample {
  readonly mdx: string;
  readonly jsx: string;
}

/**
 * `TProps` là phần dữ liệu riêng của hình, không gồm thuộc tính khung chung
 * (`theme`, `medium`, `progress`, `width`…).
 */
export interface DomainVisualProfile<TProps extends object> {
  readonly identity: DomainVisualIdentity;
  readonly props: DomainPropDocs<TProps>;
  /** Kiểm cấu trúc dữ liệu chưa tin cậy. Danh sách rỗng nghĩa là `input` đúng kiểu `TProps`. */
  validate(input: unknown): readonly ContractIssue[];
  readonly rules: readonly ScienceRule<TProps>[];
  readonly compute: ComputeSource;
  readonly samples: DomainVisualSamples<TProps>;
  readonly reveal: RevealPlan;
  /** Mô tả trợ năng sinh từ dữ liệu, nêu được kết luận chính. */
  describe(data: TProps): string;
  readonly usage: Readonly<Record<InterfaceMedium, UsageExample>>;
}

export type DomainVisualProfilePart = keyof DomainVisualProfile<object>;

/** Dùng cho danh mục chứa nhiều hình có kiểu dữ liệu khác nhau. */
export type AnyDomainVisualProfile = Omit<DomainVisualProfile<any>, 'props'> & {
  readonly props: Readonly<Record<string, DomainPropDoc>>;
};

export type DomainVisualCheck<TProps> =
  | { readonly ok: true; readonly data: TProps }
  | { readonly ok: false; readonly issues: readonly ContractIssue[] };

/** Cửa vào duy nhất trước khi vẽ: kiểm cấu trúc, rồi mới kiểm quy tắc khoa học. */
export function checkDomainVisualData<TProps extends object>(
  profile: Pick<DomainVisualProfile<TProps>, 'validate' | 'rules'>,
  input: unknown,
): DomainVisualCheck<TProps> {
  const structural = profile.validate(input);
  if (structural.length > 0) return { ok: false, issues: structural };
  const data = input as TProps;
  const scientific = profile.rules.flatMap((rule) => rule.check?.(data) ?? []);
  return scientific.length > 0 ? { ok: false, issues: scientific } : { ok: true, data };
}

/** Kiểm hình sau khi vẽ: nhãn không bị cắt và mọi quy tắc có `checkDrawing` đều đúng. */
export function checkDrawnFigure<TProps extends object>(
  profile: Pick<DomainVisualProfile<TProps>, 'rules'>,
  data: TProps,
  drawing: DrawnFigure,
): readonly ContractIssue[] {
  return [...checkLabelsInFrame(drawing), ...profile.rules.flatMap((rule) => rule.checkDrawing?.(drawing, data) ?? [])];
}

type PropDocs = Readonly<Record<string, DomainPropDoc>>;

/** Tài liệu không được bỏ trống ở bất kỳ tầng nào. */
function checkPropDocs(docs: PropDocs, path: string): ContractIssue[] {
  return Object.entries(docs).flatMap(([name, doc]) => {
    const at = `${path}.${name}`;
    const blank = (['descriptionVi', 'validVi', 'type'] as const).filter((key) => !doc[key].trim());
    return [
      ...blank.map((key) => ({ path: `${at}.${key}`, message: 'Đang bỏ trống.' })),
      ...(typeof doc.fields === 'object' ? checkPropDocs(doc.fields, `${at}.fields`) : []),
    ];
  });
}

/** Dữ liệu mẫu phải khớp tài liệu: không có thuộc tính chưa mô tả, không thiếu thuộc tính bắt buộc. */
function compareWithDocs(value: unknown, docs: PropDocs, path: string): ContractIssue[] {
  if (Array.isArray(value)) return value.flatMap((item, index) => compareWithDocs(item, docs, `${path}[${index}]`));
  if (typeof value !== 'object' || value === null) return [];
  const data = value as Readonly<Record<string, unknown>>;
  return [
    ...Object.keys(data)
      .filter((key) => !Object.hasOwn(docs, key))
      .map((key) => ({ path: `${path}.${key}`, message: 'Chưa có mục tài liệu trong props.' })),
    ...Object.entries(docs).flatMap(([key, doc]) => {
      const at = `${path}.${key}`;
      if (data[key] === undefined) return doc.required ? [{ path: at, message: 'Tài liệu ghi bắt buộc nhưng mẫu không có.' }] : [];
      return doc.fields ? compareWithDocs(data[key], doc.fields === 'recursive' ? docs : doc.fields, at) : [];
    }),
  ];
}

/** Kiểm hồ sơ đủ và khớp với chính nó (DOM-1). Danh sách rỗng nghĩa là đạt. */
export function validateDomainVisualProfile(profile: AnyDomainVisualProfile): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  const requireText = (value: string | undefined, path: string) => {
    if (!value?.trim()) issues.push({ path, message: 'Đang bỏ trống.' });
  };

  const { identity, samples, reveal } = profile;
  if (!/^[A-Z]\w*View$/.test(identity.id)) {
    issues.push({ path: 'identity.id', message: `"${identity.id}" phải viết kiểu PascalCase và kết thúc bằng "View".` });
  }
  requireText(identity.nameVi, 'identity.nameVi');
  requireText(identity.topicVi, 'identity.topicVi');
  requireText(identity.purposeVi, 'identity.purposeVi');

  issues.push(...checkPropDocs(profile.props, 'props'));

  if (profile.rules.length === 0) issues.push({ path: 'rules', message: 'Cần ít nhất một quy tắc khoa học.' });
  const ruleIds = profile.rules.map((rule) => rule.id);
  ruleIds.forEach((id, index) => {
    if (ruleIds.indexOf(id) !== index) issues.push({ path: `rules[${index}].id`, message: `Quy tắc "${id}" bị trùng.` });
    requireText(profile.rules[index].statementVi, `rules[${index}].statementVi`);
  });
  requireText(profile.compute.noteVi, 'compute.noteVi');

  for (const name of ['typical', 'edge'] as const) {
    const result = checkDomainVisualData(profile, samples[name]);
    if (result.ok) {
      requireText(profile.describe(result.data), `describe(samples.${name})`);
      issues.push(...compareWithDocs(result.data, profile.props, `samples.${name}`));
    } else {
      issues.push(...result.issues.map((item) => ({ ...item, path: `samples.${name}.${item.path}` })));
    }
  }
  const rejected = checkDomainVisualData(profile, samples.invalid.input);
  const foundPaths = rejected.ok ? [] : rejected.issues.map((item) => item.path);
  if (samples.invalid.expectedPaths.length === 0) {
    issues.push({ path: 'samples.invalid.expectedPaths', message: 'Cần nêu ít nhất một trường sai.' });
  }
  for (const path of samples.invalid.expectedPaths) {
    if (!foundPaths.includes(path)) {
      issues.push({ path: 'samples.invalid', message: `Phép kiểm không nêu được trường sai "${path}".` });
    }
  }

  REVEAL_MILESTONES.forEach((milestone, index) => {
    const lost = index === 0 ? [] : reveal[REVEAL_MILESTONES[index - 1]].filter((part) => !reveal[milestone].includes(part));
    if (lost.length > 0) {
      issues.push({ path: `reveal.${milestone}`, message: `Phần đã hiện lại biến mất: ${lost.join(', ')}.` });
    }
  });
  if (reveal[100].length === 0) issues.push({ path: 'reveal.100', message: 'Mốc cuối phải hiện đủ hình.' });

  for (const medium of MEDIUMS) {
    const component = domainVisualComponentName(medium, identity.id);
    requireText(profile.usage[medium].mdx, `usage.${medium}.mdx`);
    if (!profile.usage[medium].jsx.includes(`<${component}`)) {
      issues.push({ path: `usage.${medium}.jsx`, message: `Ví dụ phải dùng <${component}>.` });
    }
  }
  // Sách nhúng hình bằng thẻ có sẵn của trình biên dịch, không gọi thẳng component.
  const { mdx } = profile.usage.book;
  if (!mdx.includes('<DomainFigure') || !mdx.includes(`component="${identity.id}"`)) {
    issues.push({ path: 'usage.book.mdx', message: `Ví dụ của sách phải dùng <DomainFigure component="${identity.id}">.` });
  }
  return issues;
}
