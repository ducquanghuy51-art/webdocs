import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import {
  StudioSyncSummaryCard,
  type ComponentSlotId,
  type StudioPillarId,
} from '@webdocs/studio-shell';
import { PRIMITIVE_REGISTRY } from '../../../lib/primitives/shared/registry';
import { SLIDE_PURPOSES } from '../../../lib/slide/templates/purposes';
import { LIVE_DECK_INDEX } from '../../data/live-deck-index';
import { SLIDE_CORE_SPECS } from '../components/workbench-specs';

export interface OverviewScreenProps {
  readonly onOpenPillar: (pillar: StudioPillarId) => void;
  readonly onOpenComponentSlot: (slot: ComponentSlotId) => void;
}

export function OverviewScreen({ onOpenPillar, onOpenComponentSlot }: OverviewScreenProps) {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold tracking-tight mb-1">SlideKit Studio — Vỏ Đồng bộ Chuẩn JSAtlas</h1>
      <p className="text-sm text-zinc-500 mb-5">
        Bài trình chiếu STEM tương tác, đồng bộ cấu trúc 4 trụ cột &amp; 4 phong cách với Remotion và MDX-Book.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          ['Live Decks', String(LIVE_DECK_INDEX.length), 'Bộ deck hoàn chỉnh'],
          ['Templates Mục đích', String(SLIDE_PURPOSES.length), '× 4 Phong cách chuẩn'],
          ['Domain Visuals', `${DOMAIN_CATALOG_METADATA.length} + 7`, `${DOMAIN_CATALOG_METADATA.length} Slide* + 7 Diagrams`],
          ['Primitives & Layouts', `${PRIMITIVE_REGISTRY.length} + 5`, 'Đủ 5 ngăn chuẩn src/lib/'],
        ].map(([label, val, sub]) => (
          <div key={label} className="rounded-xl border border-zinc-200 bg-white p-4">
            <div className="text-xs font-semibold text-zinc-500">{label}</div>
            <div className="text-2xl font-extrabold mt-1">{val}</div>
            <div className="text-xs text-zinc-400 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button type="button" onClick={() => onOpenPillar('examples')} className="text-left rounded-xl border border-zinc-200 bg-white p-4 hover:border-zinc-400 transition-colors">
          <div className="font-bold mb-1">1. Examples ({LIVE_DECK_INDEX.length} Live Decks)</div>
          <div className="text-xs text-zinc-500">Trình chiếu tương tác, chế độ Split &amp; xuất Print PDF.</div>
        </button>
        <button type="button" onClick={() => onOpenPillar('templates')} className="text-left rounded-xl border border-zinc-200 bg-white p-4 hover:border-zinc-400 transition-colors">
          <div className="font-bold mb-1">2. Templates ({SLIDE_PURPOSES.length} Mục đích)</div>
          <div className="text-xs text-zinc-500">Xem trước sân khấu 16:9 và chỉnh Props trực tiếp.</div>
        </button>
        <button type="button" onClick={() => onOpenPillar('components')} className="text-left rounded-xl border border-zinc-200 bg-white p-4 hover:border-zinc-400 transition-colors">
          <div className="font-bold mb-1">3. Components (5 Ngăn Chuẩn)</div>
          <div className="text-xs text-zinc-500">Duyệt Domains ({DOMAIN_CATALOG_METADATA.length}+7), Primitives, Layouts, Compute và Core.</div>
        </button>
      </div>
      <StudioSyncSummaryCard
        studioLabel="SlideKit"
        syncedGroups={[
          { label: 'Canonical Templates', count: SLIDE_PURPOSES.length, detail: '28 Mục đích × 4 Canonical Themes' },
          { label: 'Canonical Domain Visuals', count: DOMAIN_CATALOG_METADATA.length, detail: 'Slide* dùng chung @webdocs/domain-visuals' },
          { label: 'Diagrams & Typography', count: '7 + 4', detail: '7 sơ đồ tư duy + 4 Scientific Typography' },
          { label: 'Core Layouts & Compute', count: '5 + 2', detail: '5 Layouts + FastSceneView / FastTableView' },
        ]}
        nativeGroups={[
          { label: 'SlideKit Signatures & Animation', count: 18, detail: 'signatures/, animation/ theo StepContext & Magic Move' },
          { label: 'Live Decks (Examples)', count: LIVE_DECK_INDEX.length, detail: 'Bộ slide bài giảng tương tác + Print PDF' },
        ]}
        infraGroups={[
          { label: 'Core Runtime & SlideDeck Engine', count: SLIDE_CORE_SPECS.length },
        ]}
        onSelectSynced={() => onOpenComponentSlot('domains')}
        onSelectNative={() => onOpenComponentSlot('primitives')}
      />
    </div>
  );
}
