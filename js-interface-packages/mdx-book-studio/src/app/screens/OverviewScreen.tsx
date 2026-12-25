import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { StudioSyncSummaryCard } from "@webdocs/studio-shell";
import { CORE_CATALOG } from "../catalog/core";
import { LAYOUT_CATALOG } from "../catalog/layouts";
import { PRIMITIVE_CATALOG } from "../catalog/primitives";
import { TEMPLATE_CATALOG } from "../catalog/templates";
import { navigateHash } from "../state/studio-route";
import type { StudioState } from "../state/use-studio-state";

export function OverviewScreen({ studio }: { studio: StudioState }) {
  const { entries, handleSelectPillar, setComponentSlot, setPillar } = studio;
  return (
    <div style={{ maxWidth: 980, margin: "0 auto" }}>
      <h1 style={{ margin: "0 0 6px", fontSize: 22 }}>MDX-Book Studio — Vỏ Đồng bộ Chuẩn JSAtlas</h1>
      <p style={{ margin: "0 0 18px", color: "var(--ws-ink-3)" }}>
        Giữ nguyên 100% ruột sách học thuật &amp; 7 bộ sách mẫu gốc; đồng bộ khung điều hướng 5 trụ cột với Remotion và SlideKit.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12, marginBottom: 20 }}>
        {[
          ["Bộ Sách Mẫu", String(entries.length || 7), "examples/books/ gốc"],
          ["Domain Visuals", `${DOMAIN_CATALOG_METADATA.length} Book*`, "Dùng chung @webdocs/domain-visuals"],
          ["Templates Mục đích", String(TEMPLATE_CATALOG.length), "28 mục đích × 4 phong cách"],
          ["Primitives & Layouts", `${PRIMITIVE_CATALOG.length} + ${LAYOUT_CATALOG.length}`, "Đủ 5 ngăn chuẩn src/lib/"],
        ].map(([label, val, sub]) => (
          <div key={label} style={{ background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: "14px 16px" }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--ws-ink-3)" }}>{label}</div>
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{val}</div>
            <div style={{ fontSize: 11.5, color: "var(--ws-ink-3)", marginTop: 2 }}>{sub}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
        <button type="button" className="ws-btn" onClick={() => handleSelectPillar("examples")} style={{ textAlign: "left", background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>1. Examples ({entries.length || 7} Bộ Sách Mẫu)</div>
          <div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>Mở đọc trực tiếp 7 bộ sách mẫu với giao diện ruột nguyên bản.</div>
        </button>
        <button type="button" className="ws-btn" onClick={() => handleSelectPillar("templates")} style={{ textAlign: "left", background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>2. Templates ({TEMPLATE_CATALOG.length} Book*Section)</div>
          <div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>Duyệt 28 mẫu section theo cây mục đích × 4 phong cách.</div>
        </button>
        <button type="button" className="ws-btn" onClick={() => handleSelectPillar("components")} style={{ textAlign: "left", background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>3. Components (5 Ngăn Chuẩn)</div>
          <div style={{ fontSize: 12.5, color: "var(--ws-ink-3)" }}>Xem {DOMAIN_CATALOG_METADATA.length} Book*, {PRIMITIVE_CATALOG.length} Primitives, {LAYOUT_CATALOG.length} Layouts, 2 Compute và copy MDX.</div>
        </button>
      </div>
      <StudioSyncSummaryCard
        studioLabel="MDX-Book"
        syncedGroups={[
          { label: "Canonical Templates", count: TEMPLATE_CATALOG.length, detail: "28 Book*Section × 4 Canonical Themes" },
          { label: "Canonical Domain Visuals", count: DOMAIN_CATALOG_METADATA.length, detail: "Book* dùng chung @webdocs/domain-visuals" },
          { label: "Diagrams & Typography", count: "7 + 4", detail: "7 sơ đồ tư duy + 4 Scientific Typography" },
          { label: "Core Layouts & Compute", count: "5 + 2", detail: "5 Layouts + FastSceneView / FastTableView" },
        ]}
        nativeGroups={[
          { label: "Book Media & Reading Overlays", count: 9, detail: "media/ (6) + BookFootnoteBar / BookTopicPillBar / BookSectionHeader" },
          { label: "Bộ Sách Mẫu (Examples)", count: entries.length || 7, detail: "Giữ nguyên 100% ruột sách học thuật gốc" },
        ]}
        infraGroups={[
          { label: "Core Runtime, Theme & Dispatcher", count: CORE_CATALOG.length },
        ]}
        onSelectSynced={() => {
          setPillar("components");
          setComponentSlot("domains");
          navigateHash("#/catalog");
        }}
        onSelectNative={() => {
          setPillar("components");
          setComponentSlot("primitives");
          navigateHash("#/catalog");
        }}
      />
    </div>
  );
}
