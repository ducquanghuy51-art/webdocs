import type { SlidePropField, SlidePurposeMeta, SlideSubjectPreset } from '../../../core/types';
import type { SlideEntryMeta } from '../shared/entry-meta';

const STYLES = [
  ['academic-editorial', 'Academic Editorial', 'Editorial', 'light'],
  ['obsidian-kinetic', 'Obsidian Kinetic', 'Kinetic', 'dark'],
  ['blueprint-studio', 'Blueprint Studio', 'Blueprint', 'light'],
] as const;

/** Ba phong cách của một template phân tích; `swatches` là màu mẫu theo đúng thứ tự. */
export function analysisStyles(purpose: string, componentStem: string, swatches: readonly [string, string, string]): SlidePurposeMeta['styles'] {
  return STYLES.map(([style, styleLabel, suffix, tone], index) => ({
    id: `${purpose}/${style}`,
    style,
    styleLabel,
    componentName: `${componentStem}${suffix}`,
    tone,
    swatchHex: swatches[index],
  }));
}

export function analysisEntryMetas(
  meta: SlidePurposeMeta,
  propSchema: SlidePropField[],
  extra: { readonly tags: string[]; readonly supportsSteps?: boolean; readonly subjectPresets?: SlideSubjectPreset<any>[] },
): SlideEntryMeta[] {
  return meta.styles.map((style) => ({
    id: style.id,
    purpose: meta.purpose,
    purposeLabel: meta.label,
    purposeViLabel: meta.viLabel,
    style: style.style,
    styleLabel: style.styleLabel,
    componentName: style.componentName,
    description: meta.description,
    tone: style.tone,
    swatchHex: style.swatchHex,
    sourcePath: `src/lib/slide/templates/analysis/${meta.purpose}`,
    propSchema,
    subjects: meta.subjects,
    flowStage: meta.flowStage,
    ...extra,
  }));
}
