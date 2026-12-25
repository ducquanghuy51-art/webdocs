/** Hồ sơ 9 phần của một hình chuyên ngành (guide-008, mục 5.1). */
import type { FastComputePackageId } from '@webdocs/scene-renderer';
import type { CoreRendererDomain } from '../renderers/index.js';
import type { ContractIssue } from './checks.js';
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

export interface DomainPropDoc {
  readonly descriptionVi: string;
  /** Giá trị hợp lệ, viết cho người soạn. Ví dụ: "số nguyên từ 1 đến 20". */
  readonly validVi: string;
  /** Đơn vị đo; bỏ trống khi đại lượng không có đơn vị. */
  readonly unit?: string;
}

type IsAny<T> = 0 extends 1 & T ? true : false;
type IsLoose<T> = IsAny<T> extends true ? true : unknown extends T ? true : false;

/** Mỗi thuộc tính đúng một mục tài liệu. Thuộc tính kiểu `any` hoặc `unknown` không khai báo được. */
export type DomainPropDocs<TProps> =
  IsAny<TProps> extends true
    ? Readonly<Record<string, DomainPropDoc>>
    : { readonly [K in keyof TProps]-?: IsLoose<TProps[K]> extends true ? never : DomainPropDoc };

/** Một điều luôn phải đúng về khoa học. `check` chỉ được gọi với dữ liệu đã qua `validate`. */
export interface ScienceRule<TProps> {
  readonly id: string;
  readonly statementVi: string;
  check(data: TProps): readonly ContractIssue[];
}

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
export type AnyDomainVisualProfile = DomainVisualProfile<any>;

export type DomainVisualCheck<TProps> =
  | { readonly ok: true; readonly data: TProps }
  | { readonly ok: false; readonly issues: readonly ContractIssue[] };

/** Cửa vào duy nhất trước khi vẽ: kiểm cấu trúc, rồi mới kiểm quy tắc khoa học. */
export function checkDomainVisualData<TProps extends object>(
  profile: DomainVisualProfile<TProps>,
  input: unknown,
): DomainVisualCheck<TProps> {
  const structural = profile.validate(input);
  if (structural.length > 0) return { ok: false, issues: structural };
  const data = input as TProps;
  const scientific = profile.rules.flatMap((rule) => rule.check(data));
  return scientific.length > 0 ? { ok: false, issues: scientific } : { ok: true, data };
}

/** Kiểm hồ sơ đủ và khớp với chính nó (DOM-1). Danh sách rỗng nghĩa là đạt. */
export function validateDomainVisualProfile<TProps extends object>(
  profile: DomainVisualProfile<TProps>,
): readonly ContractIssue[] {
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

  for (const [name, doc] of Object.entries(profile.props as Record<string, DomainPropDoc>)) {
    requireText(doc.descriptionVi, `props.${name}.descriptionVi`);
    requireText(doc.validVi, `props.${name}.validVi`);
  }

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
  return issues;
}
