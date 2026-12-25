import { MEDIUMS, domainVisualComponentName, type InterfaceMedium } from '../../contracts/naming.js';
import type { DomainVisualProfile, UsageExample } from '../../contracts/domain-visual.js';

const toAttribute = ([name, value]: readonly [string, unknown]) =>
  typeof value === 'string' && !/["\n\t\\]/.test(value) ? `${name}="${value}"` : `${name}={${JSON.stringify(value)}}`;

/** Ví dụ MDX và JSX cho ba studio, viết từ chính dữ liệu mẫu nên luôn khớp. */
export function codeUsage(id: `${string}View`, data: object, alt: string): DomainVisualProfile<object>['usage'] {
  const example = (medium: InterfaceMedium): UsageExample => {
    const jsx = `<${domainVisualComponentName(medium, id)} ${Object.entries(data).map(toAttribute).join(' ')} />`;
    const json = JSON.stringify(data).replaceAll("'", '&#39;');
    const mdx = medium === 'book' ? `<DomainFigure domain="code" component="${id}" data='${json}' alt="${alt}" />` : jsx;
    return { mdx, jsx };
  };
  return Object.fromEntries(MEDIUMS.map((medium) => [medium, example(medium)])) as Record<InterfaceMedium, UsageExample>;
}
