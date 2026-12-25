import {
  DOMAIN_CATALOG_METADATA,
  type DomainCatalogItem,
} from '@webdocs/domain-visuals/catalog';
import type { CoreRendererDomain } from '@webdocs/domain-visuals/renderers';
import type { StudioWorkbenchItem } from '@webdocs/studio-shell';

export const CANONICAL_DOMAIN_META_BY_ID: ReadonlyMap<string, DomainCatalogItem> = new Map(
  DOMAIN_CATALOG_METADATA.map((item) => [item.id, item]),
);

export const CANONICAL_DOMAIN_SUBJECT_CHIPS = [
  { id: 'all', label: 'Tất cả', count: DOMAIN_CATALOG_METADATA.length },
  {
    id: 'math',
    label: 'Toán',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'math').length,
  },
  {
    id: 'charts',
    label: 'Thống kê',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'charts').length,
  },
  {
    id: 'physics',
    label: 'Vật lý',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'physics').length,
  },
  {
    id: 'chemistry',
    label: 'Hóa học',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'chemistry').length,
  },
  {
    id: 'code',
    label: 'Mã nguồn',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'code').length,
  },
] as const;

export const CANONICAL_DOMAIN_PACKAGE_OPTIONS = [
  { id: 'all', label: 'Mọi gói js-compute' },
  ...Array.from(
    new Set(DOMAIN_CATALOG_METADATA.flatMap((d) => d.computePackages)),
  )
    .sort()
    .map((pkg) => ({ id: pkg, label: pkg })),
] as const;

export function buildVideoDomainSnippet(item: DomainCatalogItem): string {
  const componentName = `Video${item.baseName}`;
  return [
    `import { ${componentName} } from '@lib/domains';`,
    ``,
    `<${componentName}`,
    `  {...${JSON.stringify(item.defaultProps, null, 2).replace(/\n/g, '\n  ')}}`,
    `/>`,
  ].join('\n');
}

export function filterCanonicalDomains(
  subject: 'all' | CoreRendererDomain,
  computePkg: string,
  query: string,
): readonly DomainCatalogItem[] {
  const q = query.trim().toLowerCase();
  return DOMAIN_CATALOG_METADATA.filter((item) => {
    if (subject !== 'all' && item.domain !== subject) return false;
    if (computePkg !== 'all' && !item.computePackages.includes(computePkg)) return false;
    if (!q) return true;
    const hay = `${item.id} Video${item.baseName} ${item.titleVi} ${item.descriptionVi} ${item.computePackages.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });
}

export function toVideoDomainWorkbenchItem(item: DomainCatalogItem): StudioWorkbenchItem {
  return {
    id: item.id,
    name: `Video${item.baseName}`,
    title: item.titleVi,
    description: item.descriptionVi,
    categoryLabel: item.domainLabelVi,
    slot: 'domains',
    syncTier: 'synced-100',
    syncNote: `Đồng bộ 1-1 với Slide${item.baseName} & Book${item.baseName} qua @webdocs/domain-visuals.`,
    badges: [...item.computePackages],
  };
}
