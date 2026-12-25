import type { StudioId } from '../types.js';

export interface StudioSegmentedProps<Id extends string> {
  readonly label: string;
  readonly options: readonly { readonly id: Id; readonly label: string }[];
  readonly activeId: Id;
  readonly onSelect: (id: Id) => void;
}

/** Nhóm nút chọn một. */
export function StudioSegmented<Id extends string>({ label, options, activeId, onSelect }: StudioSegmentedProps<Id>) {
  return (
    <div className="ws-seg-group" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === activeId}
          data-item-id={option.id}
          onClick={() => onSelect(option.id)}
          className={`ws-btn ws-seg-btn ${option.id === activeId ? 'ws-active' : ''}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Khổ xem của từng studio (guide-008, mục 3.2): một trong bốn chỗ ba app được khác nhau. */
export const STUDIO_VIEWPORTS = {
  remotion: [
    { id: '16:9', label: '16:9' },
    { id: '9:16', label: '9:16' },
    { id: '4:5', label: '4:5' },
    { id: '1:1', label: '1:1' },
  ],
  slidekit: [
    { id: '16:9', label: '16:9' },
    { id: '4:3', label: '4:3' },
  ],
  mdxbook: [
    { id: 'web', label: 'Web' },
    { id: 'tablet', label: 'Tablet' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'a4', label: 'A4' },
  ],
} as const satisfies Record<StudioId, readonly { readonly id: string; readonly label: string }[]>;

export type StudioViewportId<S extends StudioId> = (typeof STUDIO_VIEWPORTS)[S][number]['id'];

export interface StudioViewportControlsProps<S extends StudioId> {
  readonly studio: S;
  readonly activeId: StudioViewportId<S>;
  readonly onSelect: (id: StudioViewportId<S>) => void;
}

export function StudioViewportControls<S extends StudioId>({ studio, activeId, onSelect }: StudioViewportControlsProps<S>) {
  const options = STUDIO_VIEWPORTS[studio] as readonly { readonly id: StudioViewportId<S>; readonly label: string }[];
  return <StudioSegmented label="Khổ xem" options={options} activeId={activeId} onSelect={onSelect} />;
}
