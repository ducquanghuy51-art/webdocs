/** Các phần của danh mục và ví dụ được sinh từ hồ sơ, để không phải chép tay hai lần. */
import type { DomainCatalogItem } from '../../catalog.js';
import { DOMAIN_SUBJECTS } from '../../contracts/display-catalog.js';
import type { AnyDomainVisualProfile, DomainVisualProfile } from '../../contracts/domain-visual.js';
import { MEDIUMS, domainVisualComponentName } from '../../contracts/naming.js';

const jsxValue = (value: unknown) =>
  typeof value === 'string' && !/["\\]/.test(value) ? `"${value}"` : `{${JSON.stringify(value)}}`;

/** Đoạn nhúng cho ba studio. Sách dùng `<DomainFigure>` vì trình biên dịch sách không nhận biểu thức `{…}`. */
export function physicsUsage<TProps extends object>(
  id: `${string}View`,
  data: TProps,
  altVi: string,
): DomainVisualProfile<TProps>['usage'] {
  const attributes = Object.entries(data)
    .map(([name, value]) => `\n  ${name}=${jsxValue(value)}`)
    .join('');
  const [video, slide, book] = MEDIUMS.map((medium) => `<${domainVisualComponentName(medium, id)}${attributes}\n/>`);
  // Dấu nháy đơn sẽ đóng thuộc tính `data='…'` giữa chừng.
  const json = JSON.stringify(data).replace(/'/g, '\\u0027');
  return {
    video: { mdx: video, jsx: video },
    slide: { mdx: slide, jsx: slide },
    book: { mdx: `<DomainFigure domain="physics" component="${id}" data='${json}' alt="${altVi}" />`, jsx: book },
  };
}

/** Mục danh mục dạng cũ, dùng tới khi đủ 48 hồ sơ (design-005, mục 2). */
export function catalogItemOf(profile: AnyDomainVisualProfile): DomainCatalogItem {
  const { id, nameVi, subject, purposeVi } = profile.identity;
  return {
    id,
    baseName: id.replace(/View$/, ''),
    domain: subject,
    domainLabelVi: DOMAIN_SUBJECTS.find((item) => item.id === subject)!.labelVi,
    titleVi: nameVi,
    descriptionVi: purposeVi,
    computePackages: profile.compute.packages,
    defaultProps: profile.samples.typical,
    props: Object.entries(profile.props).map(([name, doc]) => ({
      name,
      type: doc.type,
      required: doc.required,
      description: `${doc.descriptionVi} ${doc.validVi}`,
    })),
  };
}
