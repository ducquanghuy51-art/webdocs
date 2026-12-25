import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import {StudioSyncSummaryCard} from '@webdocs/studio-shell';
import type {StudioApp} from '../studio/useStudioApp';

export default function OverviewScreen({app}: {app: StudioApp}) {
  const {templateItems, modeCounts, handleSelectPillar, handleSelectComponentSlot} = app;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold tracking-tight mb-1">
        Remotion Studio — Vỏ Đồng bộ Chuẩn JSAtlas
      </h1>
      <p className="text-sm text-slate-500 mb-5">
        Thư viện mô phỏng video Toán · Khoa học, đồng bộ cấu trúc 4 trụ cột &amp; 4 phong cách với SlideKit và MDX-Book.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          ['Examples & Bài giảng', String(modeCounts.examples), 'THCS · THPT · HSG · Olympiad'],
          ['Templates Mục đích', String(templateItems.length), '28 Video*Scene × 4 Themes'],
          ['Components (@lib/*)', String(modeCounts.components), 'Domains, Primitives, Layouts, Core'],
          ['Canonical Domain Core', `${DOMAIN_CATALOG_METADATA.length} / ${DOMAIN_CATALOG_METADATA.length}`, 'Dùng chung @webdocs/domain-visuals'],
        ].map(([label, val, sub]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-slate-500">{label}</div>
            <div className="text-2xl font-semibold mt-1">{val}</div>
            <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => handleSelectPillar('examples')}
          className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 transition-colors"
        >
          <div className="font-semibold mb-1">1. Examples ({modeCounts.examples} Bài giảng)</div>
          <div className="text-xs text-slate-500">Mở Player xem video bài giảng và đọc mã nguồn gốc.</div>
        </button>
        <button
          type="button"
          onClick={() => handleSelectPillar('templates')}
          className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 transition-colors"
        >
          <div className="font-semibold mb-1">2. Templates ({templateItems.length} Video*Scene)</div>
          <div className="text-xs text-slate-500">Duyệt 28 mẫu scene trên cây mục đích × 4 phong cách.</div>
        </button>
        <button
          type="button"
          onClick={() => handleSelectPillar('components')}
          className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 transition-colors"
        >
          <div className="font-semibold mb-1">3. Components (5 Ngăn Chuẩn)</div>
          <div className="text-xs text-slate-500">Lọc theo gói js-compute, Audience, Role và tỷ lệ khung hình.</div>
        </button>
      </div>
      <StudioSyncSummaryCard
        studioLabel="Remotion"
        syncedGroups={[
          {label: 'Canonical Templates', count: templateItems.length, detail: '28 Video*Scene × 4 Canonical Themes'},
          {label: 'Canonical Domain Visuals', count: DOMAIN_CATALOG_METADATA.length, detail: 'Video* dùng chung @webdocs/domain-visuals'},
          {label: 'Diagrams & Typography', count: '7 + 4', detail: '7 sơ đồ tư duy + 4 Scientific Typography'},
          {label: 'Core Layouts & Compute', count: '5 + 2', detail: '5 Layouts + FastSceneView / FastTableView'},
        ]}
        nativeGroups={[
          {label: 'Native Remotion (30-60fps)', count: modeCounts.native, detail: 'effects/, motion typography, mô phỏng theo frame'},
          {label: 'Examples & Bài giảng', count: modeCounts.examples, detail: 'Video bài giảng hoàn chỉnh'},
        ]}
        infraGroups={[
          {label: 'Core Runtime & Backend Infra', count: modeCounts.infra},
        ]}
        onSelectSynced={() => {
          handleSelectPillar('components');
          handleSelectComponentSlot('domains');
        }}
        onSelectNative={() => {
          handleSelectPillar('components');
          handleSelectComponentSlot('primitives');
        }}
      />
    </div>
  );
}
