import {CORE_MOTION_ITEMS} from './catalog/core/motion.data';
import {CORE_RUNTIME_ITEMS} from './catalog/core/runtime.data';
import {PRIMITIVES_ATTENTION_ITEMS} from './catalog/primitives/attention.data';
import {PRIMITIVES_BACKDROPS_ITEMS} from './catalog/primitives/backdrops.data';
import {PRIMITIVES_CAMERA_ITEMS} from './catalog/primitives/camera.data';
import {PRIMITIVES_CODE_ITEMS} from './catalog/primitives/code.data';
import {PRIMITIVES_DIAGRAMS_ITEMS} from './catalog/primitives/diagrams.data';
import {PRIMITIVES_MEDIA_ITEMS} from './catalog/primitives/media.data';
import {PRIMITIVES_OVERLAYS_ITEMS} from './catalog/primitives/overlays.data';
import {PRIMITIVES_SURFACES_ITEMS} from './catalog/primitives/surfaces.data';
import {PRIMITIVES_TYPOGRAPHY_ITEMS} from './catalog/primitives/typography.data';
import {LAYOUTS_FRAMES_ITEMS} from './catalog/layouts/frames.data';
import {LAYOUTS_STAGES_ITEMS} from './catalog/layouts/stages.data';
import {COMPUTE_VIEWS_ITEMS} from './catalog/compute/views.data';
import {DOMAINS_CHARTS_ITEMS} from './catalog/domains/charts.data';
import {DOMAINS_CHEMISTRY_ITEMS} from './catalog/domains/chemistry.data';
import {DOMAINS_CODE_ITEMS} from './catalog/domains/code.data';
import {DOMAINS_MATH_ITEMS} from './catalog/domains/math.data';
import {DOMAINS_PHYSICS_ITEMS} from './catalog/domains/physics.data';
import {TEMPLATES_ANALYSIS_ITEMS} from './catalog/templates/analysis.data';
import {TEMPLATES_OPENING_ITEMS} from './catalog/templates/opening.data';
import {TEMPLATES_PRACTICE_ITEMS} from './catalog/templates/practice.data';
import {TEMPLATES_STEM_ITEMS} from './catalog/templates/stem.data';
import {TEMPLATES_THEORY_ITEMS} from './catalog/templates/theory.data';
import {EXAMPLES_FASTCALC_ITEMS} from './catalog/examples/fastcalc.data';
import {EXAMPLES_FASTGEO_ITEMS} from './catalog/examples/fastgeo.data';
import {EXAMPLES_FASTSTATS_ITEMS} from './catalog/examples/faststats.data';
import {EXAMPLES_HSG_ITEMS} from './catalog/examples/hsg.data';
import {EXAMPLES_MIXED_ITEMS} from './catalog/examples/mixed.data';
import {EXAMPLES_OLYMPIAD_ITEMS} from './catalog/examples/olympiad.data';
import {EXAMPLES_THCS_ITEMS} from './catalog/examples/thcs.data';
import {EXAMPLES_THPT_ITEMS} from './catalog/examples/thpt.data';
import {resolveShowcaseClassification} from './classification';
import {
  LIBRARY_SUBGROUPS,
  resolveItemSubgroup,
  type LibrarySubgroup,
  type ShowcaseLibraryId,
} from './subgroups';
import type {RawShowcaseItem, ShowcaseItem} from './types';

export {LIBRARY_SUBGROUPS, type LibrarySubgroup, type ShowcaseLibraryId};
export type {
  CustomBackendHelperDoc,
  PropDoc,
  ShowcaseItem,
  ShowcaseScene,
} from './types';

export const LIBRARY_GROUPS: Array<{
  id: ShowcaseItem['libraryId'];
  label: string;
  packageName: string;
}> = [
  {id: 'examples',
  label: 'Examples',
  packageName: 'examples'},
  {id: 'core',
  label: 'Core (Runtime & Motion)',
  packageName: '@lib/core'},
  {id: 'primitives',
  label: 'Primitives (Nội dung & Hiệu ứng)',
  packageName: '@lib/primitives'},
  {id: 'general',
  label: 'Layouts & Stages',
  packageName: '@lib/general'},
  {id: 'templates',
  label: 'Video Templates',
  packageName: '@lib/video'},
  {id: 'math',
  label: 'Math & Coordinates',
  packageName: '@lib/math'},
  {id: 'physics',
  label: 'Physics Simulation',
  packageName: '@lib/physics'},
  {id: 'chemistry',
  label: 'Chemistry',
  packageName: '@lib/chemistry'},
  {id: 'charts',
  label: 'Charts & Tables',
  packageName: '@lib/charts'},
  {id: 'code',
  label: 'Code Walkthrough',
  packageName: '@lib/code'},
  ];

/** Mỗi nhóm một tệp dữ liệu trong `catalog/<ngăn>/<nhóm>.data.ts`, demo tải riêng từ `<nhóm>.demos.tsx`. */
const CATALOG_GROUPS: ReadonlyArray<readonly RawShowcaseItem[]> = [
  CORE_MOTION_ITEMS,
  CORE_RUNTIME_ITEMS,
  PRIMITIVES_ATTENTION_ITEMS,
  PRIMITIVES_BACKDROPS_ITEMS,
  PRIMITIVES_CAMERA_ITEMS,
  PRIMITIVES_CODE_ITEMS,
  PRIMITIVES_DIAGRAMS_ITEMS,
  PRIMITIVES_MEDIA_ITEMS,
  PRIMITIVES_OVERLAYS_ITEMS,
  PRIMITIVES_SURFACES_ITEMS,
  PRIMITIVES_TYPOGRAPHY_ITEMS,
  LAYOUTS_FRAMES_ITEMS,
  LAYOUTS_STAGES_ITEMS,
  COMPUTE_VIEWS_ITEMS,
  DOMAINS_CHARTS_ITEMS,
  DOMAINS_CHEMISTRY_ITEMS,
  DOMAINS_CODE_ITEMS,
  DOMAINS_MATH_ITEMS,
  DOMAINS_PHYSICS_ITEMS,
  TEMPLATES_ANALYSIS_ITEMS,
  TEMPLATES_OPENING_ITEMS,
  TEMPLATES_PRACTICE_ITEMS,
  TEMPLATES_STEM_ITEMS,
  TEMPLATES_THEORY_ITEMS,
  EXAMPLES_FASTCALC_ITEMS,
  EXAMPLES_FASTGEO_ITEMS,
  EXAMPLES_FASTSTATS_ITEMS,
  EXAMPLES_HSG_ITEMS,
  EXAMPLES_MIXED_ITEMS,
  EXAMPLES_OLYMPIAD_ITEMS,
  EXAMPLES_THCS_ITEMS,
  EXAMPLES_THPT_ITEMS,
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = CATALOG_GROUPS.flat()
  .sort((a, b) => a.order - b.order)
  .map(({order: _order, ...item}) => {
    const subgroup = resolveItemSubgroup(item.id, item.libraryId);
    const classification = resolveShowcaseClassification({
      id: item.id,
      libraryId: item.libraryId,
      subgroupId: subgroup.subgroupId,
      filePath: item.filePath,
    });
    return {
      ...item,
      ...subgroup,
      ...classification,
    };
  });
