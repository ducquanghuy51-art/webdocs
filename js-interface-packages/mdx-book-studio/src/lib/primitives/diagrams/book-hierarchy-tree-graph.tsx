import type { CorePrimitiveProps, TreeItem } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame } from "../surfaces/book-primitive-frame.tsx";
import { ItemText, PLAIN_LIST, itemBox } from "./book-diagram-item.tsx";

export type BookHierarchyTreeGraphProps = CorePrimitiveProps<"book", "HierarchyTreeGraph">;

function Node({ node }: { node: TreeItem }) {
  return (
    <div data-part="node" data-emphasis={node.emphasis || undefined} style={itemBox(node.emphasis)}>
      <ItemText item={node} />
    </div>
  );
}

/** Tầng thứ ba trở đi: danh sách thụt vào theo đường nối bên trái, sâu bao nhiêu cũng được. */
function Branch({ nodes }: { nodes: readonly TreeItem[] }) {
  return (
    <ul style={{ ...PLAIN_LIST, display: "flex", flexDirection: "column", gap: "var(--theme-space-8)", marginTop: "var(--theme-space-8)", marginLeft: "var(--theme-space-8)", paddingLeft: "var(--theme-space-8)", borderLeft: "2px solid var(--theme-border-strong)" }}>
      {nodes.map((node) => (
        <li key={node.id} style={{ minWidth: 0 }}>
          <Node node={node} />
          {node.children?.length ? <Branch nodes={node.children} /> : null}
        </li>
      ))}
    </ul>
  );
}

/** Cây phân cấp: gốc ở trên, mỗi nhánh một cột, cột tự xuống hàng khi hẹp. */
export function BookHierarchyTreeGraph({ root, title, caption, className, style }: BookHierarchyTreeGraphProps) {
  const children = root.children ?? [];
  return (
    <BookPrimitiveFrame block="book-hierarchy-tree-graph" title={title} caption={caption} className={className} style={style}>
      <div style={{ alignSelf: "center", maxWidth: "100%", textAlign: "center" }}>
        <Node node={root} />
      </div>
      {children.length > 0 ? (
        <>
          <div aria-hidden="true" style={{ alignSelf: "center", width: 2, height: "var(--theme-space-12)", background: "var(--theme-border-strong)" }} />
          <ul
            data-part="branches"
            style={{ ...PLAIN_LIST, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(170px, 100%), 1fr))", gap: "var(--theme-space-12)", borderTop: "2px solid var(--theme-border-strong)", paddingTop: "var(--theme-space-12)" }}
          >
            {children.map((child) => (
              <li key={child.id} style={{ minWidth: 0 }}>
                <Node node={child} />
                {child.children?.length ? <Branch nodes={child.children} /> : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </BookPrimitiveFrame>
  );
}
