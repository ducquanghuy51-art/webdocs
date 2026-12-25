import {
  DOMAIN_CATALOG_METADATA,
  type DomainCatalogItem,
} from '@webdocs/domain-visuals/catalog';
import type { CoreRendererDomain } from '@webdocs/domain-visuals/renderers';
import { normalizeViSearch } from '../SlideCatalog/catalogFilters';

export type DomainSubjectFilter = 'all' | CoreRendererDomain;

export function filterDomainCatalog(
  items: readonly DomainCatalogItem[] = DOMAIN_CATALOG_METADATA,
  filters: {
    readonly domain?: DomainSubjectFilter;
    readonly computePackage?: string;
    readonly query?: string;
  } = {},
): readonly DomainCatalogItem[] {
  const domain = filters.domain ?? 'all';
  const pkg = filters.computePackage ?? 'all';
  const q = normalizeViSearch(filters.query ?? '');

  return items.filter((item) => {
    if (domain !== 'all' && item.domain !== domain) return false;
    if (pkg !== 'all' && !item.computePackages.includes(pkg)) return false;
    if (q) {
      const hay = normalizeViSearch(
        `${item.id} ${item.baseName} ${item.titleVi} ${item.descriptionVi} ${item.computePackages.join(' ')}`,
      );
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function buildDomainSlideSnippets(
  item: DomainCatalogItem,
  options: {
    readonly theme: string;
    readonly animateOnStep: boolean;
    readonly step: number;
  },
): { readonly jsx: string; readonly shell: string; readonly mdx: string } {
  const stepAttrs = options.animateOnStep ? ` animateOnStep step={${options.step}}` : '';
  const jsx = `<Slide${item.baseName}${stepAttrs} {...props} />`;
  const shell = `<SlideCoreRendererShell\n  component="${item.id}"\n  theme="${options.theme}"${stepAttrs ? `\n ${stepAttrs}` : ''}\n  data={props}\n/>`;
  const mdx = `<Slide${item.baseName}${stepAttrs} />`;
  return { jsx, shell, mdx };
}
