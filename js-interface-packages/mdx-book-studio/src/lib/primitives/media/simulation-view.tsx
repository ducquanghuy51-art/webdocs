// Mô phỏng trong khung cách ly (M5 nhóm 1). Cú pháp: docs/authoring/syntax.md, mục Simulation.
// Thư viện **không đặt địa chỉ mô phỏng**: web đưa vào hàm `simulationUrl` (đường trả file phải đi qua cổng đọc và đặt
// SIMULATION_HEADERS). Khung luôn là `sandbox="allow-scripts"`, KHÔNG có `allow-same-origin`: mã trong mô phỏng không chạm được
// cookie, bộ nhớ, hay trang cha.
import type { ReactNode } from "react";

import type { ContentBlock } from "../../../schema/document.ts";
import type { SimulationUrl } from "../../core/links/links.ts";
import { plainText } from "../../core/text/plain-text.ts";

/** Chuỗi `sandbox` duy nhất được dùng. Thêm bất kỳ token nào (nhất là `allow-same-origin`) là phá cách ly. */
export const SIMULATION_SANDBOX = "allow-scripts";

interface BookSimulationViewProps {
  block: ContentBlock;
  title: ReactNode;
  /** Chú thích. */
  children: ReactNode;
  simulationUrl?: SimulationUrl;
}

export function BookSimulationView({ block, title, children, simulationUrl }: BookSimulationViewProps) {
  const simulation = block.simulation!;
  const name = plainText(block.title) || "Mô phỏng";
  return (
    <figure id={block.id} data-block="simulation">
      <div data-part="head">
        <span data-part="label">{block.label}</span>
        {title ? <span data-part="title">{title}</span> : null}
      </div>
      {simulationUrl ? (
        <iframe
          data-part="frame"
          src={simulationUrl({ lessonId: simulation.lessonId, file: simulation.file })}
          title={`Mô phỏng: ${name}`}
          sandbox={SIMULATION_SANDBOX}
          loading="lazy"
          referrerPolicy="no-referrer"
          allow=""
          width="100%"
          height={simulation.height}
        />
      ) : (
        <p data-part="unavailable">Mô phỏng chưa khả dụng ở trang này.</p>
      )}
      {/* Mô tả bằng chữ luôn hiện: cho người không chạy được mã, tắt JavaScript, và trình đọc màn hình. */}
      <p data-part="description">{simulation.description}</p>
      {block.children.length ? <figcaption data-part="caption">{children}</figcaption> : null}
    </figure>
  );
}