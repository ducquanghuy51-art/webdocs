import type { PrimitiveRegistryEntry } from '../../../lib/primitives/shared/types';
import { PRIMITIVE_ORIGIN_LABELS } from './labUtils';

export interface PrimitiveCardGridProps {
  entries: PrimitiveRegistryEntry<any>[];
  activeId: string;
  onSelect: (id: string) => void;
}

function PrimitiveSchematicGlyph({
  entry,
  active,
}: {
  entry: PrimitiveRegistryEntry<any>;
  active: boolean;
}) {
  const stroke = active ? '#FFFFFF' : '#3F3F46';
  const accent = active ? '#38BDF8' : '#2563EB';
  const muted = active ? 'rgba(255,255,255,0.35)' : '#D4D4D8';

  switch (entry.category) {
    case 'core':
      return (
        <svg viewBox="0 0 36 24" className="w-9 h-6 shrink-0" aria-hidden="true">
          <rect x="1" y="1" width="34" height="22" rx="3" fill="none" stroke={muted} strokeWidth="1.2" />
          <path d="M7 9 L11 12 L7 15" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="14" y1="10" x2="27" y2="10" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14" y1="14" x2="23" y2="14" stroke={muted} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'data':
      return (
        <svg viewBox="0 0 36 24" className="w-9 h-6 shrink-0" aria-hidden="true">
          <line x1="4" y1="20" x2="32" y2="20" stroke={muted} strokeWidth="1.2" />
          <rect x="7" y="12" width="4.5" height="8" rx="1" fill={muted} />
          <rect x="14" y="8" width="4.5" height="12" rx="1" fill={accent} />
          <rect x="21" y="5" width="4.5" height="15" rx="1" fill={stroke} />
          <rect x="28" y="10" width="4.5" height="10" rx="1" fill={muted} />
        </svg>
      );
    case 'diagrams':
      return (
        <svg viewBox="0 0 36 24" className="w-9 h-6 shrink-0" aria-hidden="true">
          <rect x="13" y="2.5" width="10" height="5" rx="1.5" fill="none" stroke={accent} strokeWidth="1.4" />
          <path d="M18 7.5 V12 M9 12 H27 M9 12 V15.5 M27 12 V15.5" fill="none" stroke={muted} strokeWidth="1.2" />
          <rect x="4" y="15.5" width="10" height="5.5" rx="1.5" fill="none" stroke={stroke} strokeWidth="1.3" />
          <rect x="22" y="15.5" width="10" height="5.5" rx="1.5" fill="none" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'media':
      return (
        <svg viewBox="0 0 36 24" className="w-9 h-6 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="32" height="20" rx="3" fill="none" stroke={stroke} strokeWidth="1.3" />
          <circle cx="11" cy="9" r="2.2" fill={accent} />
          <path d="M4 18 L13 11 L20 16 L25 12 L32 18" fill="none" stroke={muted} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 24" className="w-9 h-6 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="17" height="20" rx="2.5" fill="none" stroke={accent} strokeWidth="1.4" />
          <rect x="21.5" y="2" width="12.5" height="9" rx="2" fill="none" stroke={stroke} strokeWidth="1.2" />
          <rect x="21.5" y="13" width="12.5" height="9" rx="2" fill="none" stroke={muted} strokeWidth="1.2" />
          <line x1="5.5" y1="7" x2="15.5" y2="7" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="5.5" y1="17" x2="12" y2="17" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}

export function PrimitiveCardGrid({ entries, activeId, onSelect }: PrimitiveCardGridProps) {
  if (entries.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-200 bg-zinc-50 px-4 py-8 text-center">
        <p className="text-[12.5px] font-medium text-zinc-700">
          Không tìm thấy primitive phù hợp bộ lọc.
        </p>
        <p className="text-[11.5px] text-zinc-500 mt-1">
          Thử xóa từ khóa hoặc đổi bộ lọc về &ldquo;Mọi nguồn&rdquo;.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1.5" role="listbox" aria-label="Danh sách Presentation Primitives">
      {entries.map((entry) => {
        const isActive = entry.id === activeId;
        return (
          <button
            key={entry.id}
            type="button"
            role="option"
            aria-selected={isActive}
            data-primitive-card={entry.id}
            onClick={() => onSelect(entry.id)}
            className={`w-full text-left rounded-lg border px-2.5 py-2 transition-colors flex items-start gap-2.5 ${
              isActive
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : 'border-zinc-200 bg-white text-zinc-900 hover:border-zinc-300 hover:bg-zinc-50'
            }`}
          >
            <div className="pt-0.5">
              <PrimitiveSchematicGlyph entry={entry} active={isActive} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-semibold truncate">{entry.title}</span>
                <span className={`text-[10px] font-mono shrink-0 ${isActive ? 'text-zinc-300' : 'text-zinc-400'}`}>
                  {PRIMITIVE_ORIGIN_LABELS[entry.origin]}
                </span>
              </div>
              <div className={`text-[10.5px] font-mono truncate mt-0.5 ${isActive ? 'text-sky-300' : 'text-zinc-500'}`}>
                &lt;{entry.componentName} /&gt;
              </div>
              <div className={`flex items-center gap-2 mt-1 text-[10px] font-mono ${isActive ? 'text-zinc-300' : 'text-zinc-400'}`}>
                {entry.supportsStepSync && <span>Step</span>}
                {entry.supportsMotionLineDraw && <span>SVG Draw</span>}
                {entry.supportsMagicMove && <span>Morph</span>}
                <span className="ml-auto capitalize">{entry.recommendedSurfaces[0]}</span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
