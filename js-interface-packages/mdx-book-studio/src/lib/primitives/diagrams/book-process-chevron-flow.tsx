import type { CSSProperties } from "react";

export interface BookProcessChevronStep {
  id?: string;
  label: string;
  detail?: string;
  active?: boolean;
}

export interface BookProcessChevronFlowProps {
  steps: readonly BookProcessChevronStep[];
  className?: string;
  style?: CSSProperties;
}

export function BookProcessChevronFlow({
  steps,
  className,
  style,
}: BookProcessChevronFlowProps) {
  return (
    <div
      className={className}
      data-block="book-process-chevron-flow"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "stretch",
        gap: "var(--book-space-2, 8px)",
        ...style,
      }}
    >
      {steps.map((step, idx) => (
        <div
          key={step.id ?? idx}
          data-part="step"
          style={{
            flex: "1 1 160px",
            display: "flex",
            alignItems: "center",
            gap: "var(--book-space-2, 8px)",
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "var(--book-space-3, 12px) var(--book-space-4, 16px)",
              borderRadius: "0.5rem",
              background: step.active
                ? "var(--book-accent-soft, rgba(29, 78, 216, 0.12))"
                : "var(--book-surface-elevated, #f3efe6)",
              border: `1px solid ${step.active ? "var(--book-accent, #1d4ed8)" : "var(--book-border, rgba(28, 25, 23, 0.18))"}`,
            }}
          >
            <div style={{ fontSize: "0.85em", fontWeight: 700, fontVariantNumeric: "tabular-nums", color: "var(--book-accent, #1d4ed8)" }}>
              {String(idx + 1).padStart(2, "0")}
            </div>
            <div style={{ fontWeight: 700 }}>{step.label.normalize("NFC")}</div>
            {step.detail ? (
              <div style={{ fontSize: "0.9em", color: "var(--book-muted, inherit)", marginTop: 4 }}>
                {step.detail.normalize("NFC")}
              </div>
            ) : null}
          </div>
          {idx < steps.length - 1 ? <span aria-hidden="true">→</span> : null}
        </div>
      ))}
    </div>
  );
}
