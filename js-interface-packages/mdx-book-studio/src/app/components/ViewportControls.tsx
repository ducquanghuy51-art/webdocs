import type { ViewportPreset } from "../lib/viewport";

export function ViewportControls({
  viewport,
  onChoose,
}: {
  viewport: ViewportPreset;
  onChoose: (viewport: ViewportPreset) => void;
}) {
  return (
    <div className="ws-seg-group" role="group" aria-label="Khung đọc sách">
      {(
        [
          ["web", "Web"],
          ["tablet", "Tab"],
          ["mobile", "Mob"],
          ["a4", "A4"],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChoose(id)}
          className={`ws-btn ws-seg-btn ${viewport === id ? "ws-active" : ""}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
