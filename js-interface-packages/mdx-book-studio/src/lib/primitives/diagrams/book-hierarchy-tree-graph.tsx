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
        gap: "var(--theme-space-16)",
        ...style,
      }}
    >
      <div
        data-part="root"
        style={{
          padding: "var(--theme-space-8) var(--theme-space-24)",
          borderRadius: "0.5rem",
          background: "var(--theme-surface-elevated)",
          border: "2px solid var(--theme-accent)",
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
            gap: "var(--theme-space-12)",
            width: "100%",
          }}
        >
          {children.map((child) => (
            <div
              key={child.id}
              style={{
                padding: "var(--theme-space-12) var(--theme-space-16)",
                borderRadius: "0.5rem",
                background: "var(--theme-surface)",
                border: "1px solid var(--theme-border)",
              }}
            >
              <div style={{ fontWeight: 700 }}>{child.label.normalize("NFC")}</div>
              {child.children && child.children.length > 0 ? (
                <ul style={{ margin: "6px 0 0", paddingLeft: "1.1rem", color: "var(--theme-text-secondary)" }}>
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
