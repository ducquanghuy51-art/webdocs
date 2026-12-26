import type { SlidePropField, SlidePurposeMeta } from '../../../core/types';
import type { SlideEntryMeta } from '../shared/entry-meta';

const STYLES = [
  ['academic-editorial', 'Academic Editorial', 'Editorial', 'light', '#FAF8F4'],
  ['obsidian-kinetic', 'Obsidian Kinetic', 'Kinetic', 'dark', '#07090F'],
  ['blueprint-studio', 'Blueprint Studio', 'Blueprint', 'light', '#F4F6F9'],
] as const;

/** Ba phong cách của một template luyện tập. */
export function practiceStyles(purpose: string, componentStem: string): SlidePurposeMeta['styles'] {
  return STYLES.map(([style, styleLabel, suffix, tone, swatchHex]) => ({
    id: `${purpose}/${style}`,
    style,
    styleLabel,
    componentName: `${componentStem}${suffix}`,
    tone,
    swatchHex,
  }));
}

export function practiceEntryMetas(
  meta: SlidePurposeMeta,
  propSchema: SlidePropField[],
  extra: { readonly tags: string[]; readonly supportsSteps?: boolean },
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
    sourcePath: `src/lib/slide/templates/practice/${meta.purpose}`,
    propSchema,
    subjects: meta.subjects,
    flowStage: meta.flowStage,
    ...extra,
  }));
}
