import type { DomainCatalogItem } from "@webdocs/domain-visuals/catalog";

export function DomainPropsPanel({
  item,
  jsonOverride,
  onChangeJson,
}: {
  item: DomainCatalogItem;
  jsonOverride: string | null;
  onChangeJson: (json: string | null) => void;
}) {
  return (
    <div style={{ fontSize: 12.5 }}>
      <div style={{ fontWeight: 700, marginBottom: 6 }}>Book{item.baseName}</div>
      <div style={{ color: "var(--ws-ink-3)", marginBottom: 8 }}>{item.descriptionVi}</div>
      <textarea
        rows={10}
        value={jsonOverride ?? JSON.stringify(item.defaultProps, null, 2)}
        onChange={(e) => onChangeJson(e.target.value)}
        style={{
          width: "100%",
          fontFamily: "var(--ws-mono, monospace)",
          fontSize: 11,
          padding: 8,
          borderRadius: 8,
          border: "1px solid var(--ws-border)",
        }}
      />
      {jsonOverride ? (
        <button
          type="button"
          onClick={() => onChangeJson(null)}
          className="ws-btn ws-btn-outline"
          style={{ width: "100%", marginTop: 6 }}
        >
          Khôi phục mặc định
        </button>
      ) : null}
    </div>
  );
}
