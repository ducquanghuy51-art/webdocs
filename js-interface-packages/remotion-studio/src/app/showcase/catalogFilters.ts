import {
  getPlatformProfile,
  type PlatformAspectLabel,
} from '../../lib/video/stage/view/VideoPlatformProfiles';
import type {FastPackageId, ShowcaseRole} from './classification';
import type {ShowcaseItem} from './registry';

export type ShowcaseMode = 'components' | 'examples';
export type AudienceViewMode = 'end-user' | 'developer';
export type RoleFilter = ShowcaseRole | 'all';
export type PackageFilter = FastPackageId | 'all';

export type ExampleTrackId =
  | 'all'
  | 'fastcalc'
  | 'faststats'
  | 'thcs'
  | 'thpt'
  | 'hsg'
  | 'olympiad'
  | 'mixed';

export type BackendFilter = 'all' | 'pure-fast' | 'with-helpers';

export type AspectFilter = 'all' | '16:9' | '9:16' | '4:5' | '1:1' | 'multi-aspect';

export type LibraryFilter =
  | 'all'
  | 'core'
  | 'primitives'
  | 'general'
  | 'templates'
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'charts'
  | 'code';

export const COMPONENT_LIBRARY_LABELS: Record<
  Exclude<LibraryFilter, 'all'>,
  string
> = {
  core: 'Core',
  primitives: 'Primitives',
  general: 'Layouts & Stages',
  templates: 'Templates',
  math: 'Math',
  physics: 'Physics',
  chemistry: 'Chemistry',
  charts: 'Charts',
  code: 'Code',
};

export interface ShowcaseFilterCriteria {
  mode?: ShowcaseMode;
  audienceView?: AudienceViewMode;
  role?: RoleFilter;
  compatiblePackage?: PackageFilter;
  query?: string;
  libraryId?: string;
  subgroupId?: string;
  exampleTrack?: ExampleTrackId;
  backend?: BackendFilter;
  aspect?: AspectFilter;
}

export const EXAMPLE_TRACK_LABELS: Record<Exclude<ExampleTrackId, 'all'>, string> = {
  fastcalc: 'Giải tích & Đại số (FastCalc)',
  faststats: 'Xác suất & Thống kê (FastStats)',
  thcs: 'Hình học THCS',
  thpt: 'Hình học THPT',
  hsg: 'Hình học HSG',
  olympiad: 'Hình học Olympiad',
  mixed: 'Tổng hợp & Khác',
};

export function hasCustomBackendHelpers(item: ShowcaseItem): boolean {
  return Boolean(item.customBackendHelpers && item.customBackendHelpers.length > 0);
}

export function getItemAspectLabel(item: ShowcaseItem): PlatformAspectLabel {
  const ratio = item.width / Math.max(1, item.height);
  if (Math.abs(ratio - 1) <= 0.05) return '1:1';
  if (Math.abs(ratio - 0.8) <= 0.05) return '4:5';
  if (item.height > item.width) return '9:16';
  return '16:9';
}

export function getItemPlatformBadges(item: ShowcaseItem): PlatformAspectLabel[] {
  const badges = new Set<PlatformAspectLabel>();
  if (item.platformTags && item.platformTags.length > 0) {
    for (const tag of item.platformTags) {
      badges.add(getPlatformProfile(tag).aspectLabel);
    }
  } else {
    badges.add(getItemAspectLabel(item));
  }

  if (item.supportsMultiAspect) {
    badges.add('16:9');
    badges.add('9:16');
    badges.add('1:1');
  }

  return Array.from(badges);
}

export function getExampleTrack(
  item: ShowcaseItem,
): Exclude<ExampleTrackId, 'all'> {
  const sg = item.subgroupId;
  if (
    sg === 'examples-fastcalc' ||
    sg === 'examples-fastcalc-variation' ||
    sg === 'examples-fastcalc-sign' ||
    sg === 'examples-fastcalc-tangent'
  ) {
    return 'fastcalc';
  }
  if (sg === 'examples-faststats') return 'faststats';
  if (sg === 'examples-fastgeo-thcs') return 'thcs';
  if (sg === 'examples-fastgeo-thpt') return 'thpt';
  if (sg === 'examples-fastgeo-hsg' || sg === 'examples-fastgeo') return 'hsg';
  if (sg === 'examples-fastgeo-olympiad') return 'olympiad';
  return 'mixed';
}

export function filterShowcaseItems(
  items: readonly ShowcaseItem[],
  criteria: ShowcaseFilterCriteria = {},
): ShowcaseItem[] {
  const q = criteria.query?.trim().toLowerCase() ?? '';

  return items.filter((item) => {
    if (criteria.mode === 'examples' && item.libraryId !== 'examples') {
      return false;
    }
    if (criteria.mode === 'components' && item.libraryId === 'examples') {
      return false;
    }
    if (criteria.audienceView === 'end-user' && item.audience === 'dev-backend') {
      return false;
    }
    if (criteria.role && criteria.role !== 'all' && item.role !== criteria.role) {
      return false;
    }
    if (
      criteria.compatiblePackage &&
      criteria.compatiblePackage !== 'all' &&
      !item.compatiblePackages.includes(criteria.compatiblePackage)
    ) {
      return false;
    }
    if (
      criteria.libraryId &&
      criteria.libraryId !== 'all' &&
      item.libraryId !== criteria.libraryId
    ) {
      return false;
    }
    if (
      criteria.subgroupId &&
      criteria.subgroupId !== 'all' &&
      item.subgroupId !== criteria.subgroupId
    ) {
      return false;
    }
    if (
      criteria.exampleTrack &&
      criteria.exampleTrack !== 'all' &&
      item.libraryId === 'examples' &&
      getExampleTrack(item) !== criteria.exampleTrack
    ) {
      return false;
    }
    if (criteria.backend === 'pure-fast' && hasCustomBackendHelpers(item)) {
      return false;
    }
    if (criteria.backend === 'with-helpers' && !hasCustomBackendHelpers(item)) {
      return false;
    }
    if (criteria.aspect && criteria.aspect !== 'all') {
      if (criteria.aspect === 'multi-aspect') {
        if (!item.supportsMultiAspect) return false;
      } else {
        const badges = getItemPlatformBadges(item);
        if (!badges.includes(criteria.aspect)) return false;
      }
    }
    if (q.length > 0) {
      const haystack = `${item.name} ${item.summary} ${item.subgroupLabel} ${item.filePath} ${item.compatibleCommands.join(' ')}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function groupExamplesByTrack(
  items: readonly ShowcaseItem[],
): Array<{
  track: Exclude<ExampleTrackId, 'all'>;
  label: string;
  items: ShowcaseItem[];
}> {
  const order: Array<Exclude<ExampleTrackId, 'all'>> = [
    'fastcalc',
    'faststats',
    'thcs',
    'thpt',
    'hsg',
    'olympiad',
    'mixed',
  ];
  const buckets = new Map<Exclude<ExampleTrackId, 'all'>, ShowcaseItem[]>();
  for (const t of order) buckets.set(t, []);

  for (const item of items) {
    if (item.libraryId !== 'examples') continue;
    buckets.get(getExampleTrack(item))!.push(item);
  }

  return order
    .map((track) => ({
      track,
      label: EXAMPLE_TRACK_LABELS[track],
      items: buckets.get(track) ?? [],
    }))
    .filter((group) => group.items.length > 0);
}

export function groupComponentsByLibrary(
  items: readonly ShowcaseItem[],
): Array<{
  libraryId: Exclude<LibraryFilter, 'all'>;
  label: string;
  items: ShowcaseItem[];
}> {
  const order: Array<Exclude<LibraryFilter, 'all'>> = [
    'core',
    'primitives',
    'general',
    'templates',
    'math',
    'physics',
    'chemistry',
    'charts',
    'code',
  ];
  const buckets = new Map<Exclude<LibraryFilter, 'all'>, ShowcaseItem[]>();
  for (const lib of order) buckets.set(lib, []);

  for (const item of items) {
    if (item.libraryId === 'examples') continue;
    const bucket = buckets.get(item.libraryId as Exclude<LibraryFilter, 'all'>);
    if (bucket) bucket.push(item);
  }

  return order
    .map((libraryId) => ({
      libraryId,
      label: COMPONENT_LIBRARY_LABELS[libraryId],
      items: buckets.get(libraryId) ?? [],
    }))
    .filter((group) => group.items.length > 0);
}
