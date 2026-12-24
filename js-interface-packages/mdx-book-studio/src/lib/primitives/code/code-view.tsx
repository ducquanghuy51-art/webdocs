import { Fragment } from "react";

import type { BlockNode } from "../../../schema/document.ts";

export function CodeView({ node }: { node: Extract<BlockNode, { type: "code" }> }) {
  return (
    <div data-block="code" data-language={node.language}>
      {/* Cho phép đưa tiêu điểm vào để cuộn dòng dài bằng bàn phím. */}
      <pre data-part="body" tabIndex={0} aria-label={`Đoạn mã ${node.language}`}>
        <code>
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
        </code>
      </pre>
    </div>
  );
}
