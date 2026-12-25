/** Các phần của hồ sơ và danh mục được sinh từ hồ sơ, để không phải chép tay hai lần. */
import type { DomainCatalogItem } from '../../catalog.js';
import { DOMAIN_SUBJECTS } from '../../contracts/display-catalog.js';
import type { AnyDomainVisualProfile, DomainVisualProfile } from '../../contracts/domain-visual.js';
import { domainVisualComponentName, type InterfaceMedium } from '../../contracts/naming.js';

const jsxValue = (value: unknown) =>
  typeof value === 'string' && !/["\\]/.test(value) ? `"${value}"` : `{${JSON.stringify(value)}}`;

/** Đoạn nhúng cho ba studio. Sách dùng `<DomainFigure>` vì trình biên dịch sách không nhận biểu thức `{…}`. */
export function chartUsage<TProps extends object>(
  id: `${string}View`,
  data: TProps,
  altVi: string,
): DomainVisualProfile<TProps>['usage'] {
  const attributes = Object.entries(data)
    .map(([name, value]) => `\n  ${name}=${jsxValue(value)}`)
    .join('');
  const tag = (medium: InterfaceMedium) => `<${domainVisualComponentName(medium, id)}${attributes}\n/>`;
  // Dấu nháy đơn sẽ đóng thuộc tính `data='…'` giữa chừng.
  const json = JSON.stringify(data).replace(/'/g, '\\u0027');
  return {
    video: { mdx: tag('video'), jsx: tag('video') },
    slide: { mdx: tag('slide'), jsx: tag('slide') },
    book: { mdx: `<DomainFigure domain="charts" component="${id}" data='${json}' alt="${altVi}" />`, jsx: tag('book') },
  };
}

/** Mục danh mục dạng cũ, dùng tới khi đủ 48 hồ sơ (design-005, mục 2). */
export function chartCatalogItem(profile: AnyDomainVisualProfile): DomainCatalogItem {
  const { id, nameVi, subject, purposeVi } = profile.identity;
  return {
    id,
    baseName: id.replace(/View$/, ''),
    domain: subject,
    domainLabelVi: DOMAIN_SUBJECTS.find((item) => item.id === subject)!.labelVi,
    titleVi: nameVi,
    descriptionVi: purposeVi,
    computePackages: profile.compute.packages,
    defaultProps: { ...profile.samples.typical },
    props: Object.entries(profile.props).map(([name, { type, required, descriptionVi, validVi }]) => ({
      name,
      type,
      required,
      description: `${descriptionVi} ${validVi}`,
    })),
  };
}

const axisName = (descriptionVi: string) => ({
  descriptionVi,
  validVi: 'Chữ, gồm tên đại lượng và đơn vị đo nếu có, ví dụ "Chiều cao (cm)".',
  type: 'chữ',
  required: false as const,
});

/** Tên hai trục, cùng một tên thuộc tính ở mọi biểu đồ có hai trục: theo đúng vị trí trên hình. */
export const axisNameProps = {
  xLabel: axisName('Tên đại lượng ở trục ngang.'),
  yLabel: axisName('Tên đại lượng ở trục đứng.'),
};

/** Câu nêu tên trục cho mô tả trợ năng. */
export function axisNamesText(xLabel?: string, yLabel?: string): string {
  const parts = [xLabel && `trục ngang là ${xLabel}`, yLabel && `trục đứng là ${yLabel}`].filter(Boolean).join(', ');
  return parts ? ` Trên hình, ${parts}.` : '';
}
