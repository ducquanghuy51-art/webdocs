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
        gap: "var(--theme-space-8)",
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
            gap: "var(--theme-space-8)",
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "var(--theme-space-12) var(--theme-space-16)",
              borderRadius: "0.5rem",
              background: step.active
                ? "var(--theme-accent-soft)"
                : "var(--theme-surface-elevated)",
              border: `1px solid ${step.active ? "var(--theme-accent)" : "var(--theme-border)"}`,
            }}
          >
            <div style={{ fontSize: "0.85em", fontWeight: 700, fontVariantNumeric: "tabular-nums", color: "var(--theme-accent)" }}>
              {String(idx + 1).padStart(2, "0")}
            </div>
            <div style={{ fontWeight: 700 }}>{step.label.normalize("NFC")}</div>
            {step.detail ? (
              <div style={{ fontSize: "0.9em", color: "var(--theme-text-secondary)", marginTop: 4 }}>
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
