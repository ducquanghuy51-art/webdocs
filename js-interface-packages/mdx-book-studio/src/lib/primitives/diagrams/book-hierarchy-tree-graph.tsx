import type { CSSProperties } from "react";

export interface BookHierarchyTreeNode {
  id: string;
  label: string;
  children?: readonly BookHierarchyTreeNode[];
}

export interface BookHierarchyTreeGraphProps {
  root: BookHierarchyTreeNode;
  className?: string;
  style?: CSSProperties;
}

export function BookHierarchyTreeGraph({
  root,
  className,
  style,
}: BookHierarchyTreeGraphProps) {
  const children = root.children ?? [];
  return (
    <div
      className={className}
      data-block="book-hierarchy-tree-graph"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--book-space-4, 16px)",
        ...style,
      }}
    >
      <div
        data-part="root"
        style={{
          padding: "var(--book-space-2, 8px) var(--book-space-5, 24px)",
          borderRadius: "0.5rem",
          background: "var(--book-surface-elevated, #f3efe6)",
          border: "2px solid var(--book-accent, #1d4ed8)",
          fontWeight: 700,
        }}
      >
        {root.label.normalize("NFC")}
      </div>
      {children.length > 0 ? (
        <div
          data-part="branches"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "var(--book-space-3, 12px)",
            width: "100%",
          }}
        >
          {children.map((child) => (
            <div
              key={child.id}
              style={{
                padding: "var(--book-space-3, 12px) var(--book-space-4, 16px)",
                borderRadius: "0.5rem",
                background: "var(--book-surface, #ffffff)",
                border: "1px solid var(--book-border, rgba(28, 25, 23, 0.18))",
              }}
            >
              <div style={{ fontWeight: 700 }}>{child.label.normalize("NFC")}</div>
              {child.children && child.children.length > 0 ? (
                <ul style={{ margin: "6px 0 0", paddingLeft: "1.1rem", color: "var(--book-muted, inherit)" }}>
                  {child.children.map((leaf) => (
                    <li key={leaf.id}>{leaf.label.normalize("NFC")}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
