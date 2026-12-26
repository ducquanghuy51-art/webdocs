import type { SlidePropField, SlidePurposeMeta, SlideSubjectPreset } from '../../../core/types';
import type { SlideEntryMeta } from '../shared/entry-meta';

/** Ba mục danh mục của một template: cùng một component, mỗi mục mở sẵn một theme. */
export function openingEntryMetas(
  meta: SlidePurposeMeta,
  propSchema: SlidePropField[],
  extra: { readonly tags: string[]; readonly subjectPresets?: SlideSubjectPreset<any>[] },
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
    sourcePath: `src/lib/slide/templates/opening/${meta.purpose}`,
    propSchema,
    subjects: meta.subjects,
    flowStage: meta.flowStage,
    ...extra,
  }));
}
