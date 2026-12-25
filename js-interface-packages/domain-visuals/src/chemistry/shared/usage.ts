import { MEDIUMS, domainVisualComponentName, type InterfaceMedium } from '../../contracts/naming.js';
import type { DomainVisualProfile, UsageExample } from '../../contracts/domain-visual.js';

const toAttribute = ([name, value]: readonly [string, unknown]) =>
  typeof value === 'string' ? `${name}="${value}"` : `${name}={${JSON.stringify(value)}}`;

/** Ví dụ MDX và JSX của một hình Hóa học cho ba studio, viết từ chính dữ liệu mẫu nên luôn chạy được. */
export function chemistryUsage(id: `${string}View`, data: object, alt: string): DomainVisualProfile<object>['usage'] {
  const example = (medium: InterfaceMedium): UsageExample => {
    const jsx = `<${domainVisualComponentName(medium, id)} ${Object.entries(data).map(toAttribute).join(' ')} />`;
    const mdx =
      medium === 'book'
        ? `<DomainFigure domain="chemistry" component="${id}" data='${JSON.stringify(data)}' alt="${alt}" />`
        : jsx;
    return { mdx, jsx };
  };
  return Object.fromEntries(MEDIUMS.map((medium) => [medium, example(medium)])) as Record<InterfaceMedium, UsageExample>;
}
