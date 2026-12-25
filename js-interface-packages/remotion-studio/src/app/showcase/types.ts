import type React from 'react';
import type {PlatformProfileId} from '@lib/video';
import type {
  CompatibilityTier,
  FastPackageId,
  ShowcaseAudience,
  ShowcaseRole,
  SourceSlotId,
} from './classification';
import type {ShowcaseLibraryId} from './subgroups';

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ShowcaseScene {
  label: string;
  frame: number;
}

export interface CustomBackendHelperDoc {
  name: string;
  purpose: string;
  reasonNotInFast: string;
}

export interface ShowcaseItem {
  id: string;
  libraryId: ShowcaseLibraryId;
  libraryLabel: string;
  /** Mã mục đích trong danh mục chung; chỉ template mới có. */
  templatePurpose?: string;
  subgroupId: string;
  subgroupLabel: string;
  packageName: string;
  name: string;
  filePath: string;
  summary: string;
  durationInFrames: number;
  fps: number;
  width: number;
  height: number;
  /** Tải demo khi mở mục; demo và ví dụ không nằm trong gói tải lần đầu. */
  loadDemo: () => Promise<React.FC>;
  usageCode: string;
  props: PropDoc[];
  scenes?: ShowcaseScene[];
  /** Custom math/geometry helpers defined locally because no equivalent exists in fastcalc/fastgeo/fastgraph/faststats. */
  customBackendHelpers?: CustomBackendHelperDoc[];
  /** Target platform profiles supported by this item. */
  platformTags?: PlatformProfileId[];
  /** Enables live 16:9 / 9:16 / 1:1 viewport switching in the Showcase preview bar. */
  supportsMultiAspect?: boolean;
  /** Target user tier: end-user, author-advanced, or dev-backend. */
  audience: ShowcaseAudience;
  /** Functional role of the item in the component architecture. */
  role: ShowcaseRole;
  /** Compatible js-compute-packages (or 'standalone' if pure UI). */
  compatiblePackages: readonly FastPackageId[];
  /** Specific functions/commands in js-compute-packages whose output feeds this item. */
  compatibleCommands: readonly string[];
  /** Canonical 6-slot source directory under src/lib/ (or 'examples'). */
  sourceSlot: SourceSlotId;
  /** Cross-studio canonical vs Remotion-native vs backend-infra tier. */
  compatibilityTier: CompatibilityTier;
  /** Optional guidance to disambiguate similar/overlapping components. */
  selectionHint?: string;
}

/** Mục khai báo trong `catalog/`; phân nhóm và phân loại được tính ở `registry.tsx`. */
export type RawShowcaseItem = Omit<
  ShowcaseItem,
  | 'subgroupId'
  | 'subgroupLabel'
  | 'audience'
  | 'role'
  | 'compatiblePackages'
  | 'compatibleCommands'
  | 'sourceSlot'
  | 'compatibilityTier'
  | 'selectionHint'
> & {
  /** Vị trí trong Showcase (tăng dần). Các mục cách nhau 10 để chèn thêm mà không phải đánh số lại. */
  order: number;
};
