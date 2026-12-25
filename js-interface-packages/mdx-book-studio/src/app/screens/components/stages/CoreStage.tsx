import type { SlotStageProps } from "./types";

export function CoreStage({ wbItem }: SlotStageProps) {
  return (
    <div style={{ padding: 8 }}>
      <div className="ws-mono" style={{ fontSize: 14, fontWeight: 700, color: "var(--ws-brand)" }}>{wbItem.name}</div>
      <p style={{ fontSize: 13, color: "var(--ws-ink-2)", marginTop: 6 }}>{wbItem.description}</p>
    </div>
  );
}
