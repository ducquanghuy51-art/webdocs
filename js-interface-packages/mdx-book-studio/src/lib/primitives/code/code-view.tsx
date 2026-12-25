import { Fragment } from "react";

import type { BlockNode } from "../../../schema/document.ts";
import { BookCodeFrame } from "./book-code-block.tsx";

/** Lớp nối: vẽ khối mã đã được trình biên dịch tách token. */
export function CodeView({ node }: { node: Extract<BlockNode, { type: "code" }> }) {
  return (
    <BookCodeFrame language={node.language}>
      {node.lines.map((line, row) => (
        <Fragment key={row}>
          {row > 0 ? "\n" : null}
          {line.map((token, i) =>
            token.kind ? (
              <span key={i} data-tok={token.kind}>
                {token.text}
              </span>
            ) : (
              <Fragment key={i}>{token.text}</Fragment>
            ),
          )}
        </Fragment>
      ))}
    </BookCodeFrame>
  );
}
