import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import { PropsEditor } from '../../components/PropsEditor';
import { resolveSlideProps, type SlidePropsById } from './slide-props';
import { useSlideEntries } from './slide-entries';

export interface TemplatePropsPanelProps {
  readonly slideId: string;
  readonly purpose: string;
  readonly themeId: CanonicalShellThemeId;
  readonly propsBySlideId: SlidePropsById;
  readonly onChange: (slideId: string, nextValues: Record<string, any>) => void;
  readonly onReset: (slideId: string) => void;
}

export function TemplatePropsPanel({
  slideId,
  purpose,
  themeId,
  propsBySlideId,
  onChange,
  onReset,
}: TemplatePropsPanelProps) {
  const entries = useSlideEntries(purpose);
  const entry = entries.find((item) => item.id === slideId) ?? entries[0];
  return (
    <PropsEditor
      entry={entry}
      values={resolveSlideProps(entry, propsBySlideId, themeId)}
      onChange={(nextValues) => onChange(entry.id, nextValues)}
      onReset={() => onReset(entry.id)}
    />
  );
}
