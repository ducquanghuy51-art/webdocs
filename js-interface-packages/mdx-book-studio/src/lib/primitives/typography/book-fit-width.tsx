"use client";

// Công thức rộng hơn cột được thu cỡ theo bề rộng cột, không dưới 0,75 cỡ chữ quanh nó; vẫn không vừa thì cuộn
// ngang trong chỗ của nó. CSS tính lại theo khổ giấy nên khi in cũng thu đúng.
import { useEffect, useRef, useState, type ReactNode } from "react";

export function BookFitWidth({ children, contentKey }: { children: ReactNode; contentKey: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [widthEm, setWidthEm] = useState<number>();

  useEffect(() => {
    let live = true;
    const measure = () => {
      const element = host.current;
      if (!live || !element) return;
      const { width, fontSize } = element.style;
      element.style.width = "max-content";
      element.style.fontSize = "1em";
      const size = parseFloat(getComputedStyle(element).fontSize);
      // Thêm 2% để làm tròn phông không sinh thanh cuộn.
      if (size > 0 && element.scrollWidth > 0) setWidthEm((element.scrollWidth / size) * 1.02);
      element.style.width = width;
      element.style.fontSize = fontSize;
    };
    measure();
    void document.fonts?.ready.then(measure);
    return () => {
      live = false;
    };
  }, [contentKey]);

  return (
    <div style={{ containerType: "inline-size", width: "100%", minWidth: 0 }}>
      <div
        ref={host}
        data-part="fit-width"
        style={{
          overflowX: "auto",
          overflowY: "hidden",
          fontSize: widthEm ? `max(0.75em, min(1em, calc(100cqw / ${widthEm.toFixed(2)})))` : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}
