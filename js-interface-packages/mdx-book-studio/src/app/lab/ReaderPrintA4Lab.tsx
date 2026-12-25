import { useMemo, useState } from "react";
import { StudioLabWorkbench } from "@webdocs/studio-shell";
import katex from "katex";
import { ThemeButtons } from "../components/theme-choice";

const PAPER_PALETTES: Record<string, { bg: string; fg: string; muted: string; border: string }> = {
  paper: { bg: "#fffdf9", fg: "#1c1917", muted: "#57534e", border: "#e7e5e4" },
  sepia: { bg: "#f4ecd8", fg: "#3b2f2f", muted: "#6b5a45", border: "#d6c8a8" },
  dark: { bg: "#141820", fg: "#e2e8f0", muted: "#94a3b8", border: "#334155" },
};

export interface ReaderPrintA4LabProps {
  paperTheme: string;
  onChoosePaperTheme: (theme: any) => void;
}

export function ReaderPrintA4Lab({ paperTheme, onChoosePaperTheme }: ReaderPrintA4LabProps) {
  const [fontSize, setFontSize] = useState(15);
  const [lineHeight, setLineHeight] = useState(1.7);
  const [printMargin, setPrintMargin] = useState(36);
  const [showPrintGuides, setShowPrintGuides] = useState(true);
  const [viewMode, setViewMode] = useState<"compare" | "web" | "a4">("compare");

  const palette = PAPER_PALETTES[paperTheme] ?? PAPER_PALETTES.paper;
  const formulaHtml = useMemo(
    () =>
      katex.renderToString("\\int_a^b f(x)\\,dx = F(b) - F(a)", {
        displayMode: true,
        throwOnError: false,
      }),
    [],
  );

  return (
    <StudioLabWorkbench
      title="Reader & Print A4 Lab"
      countLabel="Web vs A4 (794px)"
      toolbarActions={
        <div className="ws-lab-mode-tabs">
          {(
            [
              ["compare", "So sánh"],
              ["web", "Web"],
              ["a4", "A4 (794px)"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`ws-lab-mode-tab${viewMode === id ? " is-active" : ""}`}
              onClick={() => setViewMode(id)}
            >
              {label}
            </button>
          ))}
        </div>
      }
      stageSlot={
        <div
          style={{
            display: "grid",
            gridTemplateColumns: viewMode === "compare" ? "minmax(0, 1fr) minmax(0, 1.1fr)" : "minmax(0, 1fr)",
            gap: 14,
            alignItems: "start",
            width: "100%",
          }}
        >
          {viewMode !== "a4" && (
            <div style={{ background: palette.bg, color: palette.fg, border: `1px solid ${palette.border}`, borderRadius: 12, padding: 24 }}>
              <div style={{ fontSize: 10.5, fontFamily: "monospace", color: palette.muted, marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
                <span>WEB READING · FLUID</span>
                <span>{paperTheme.toUpperCase()}</span>
              </div>
              <h3 style={{ margin: "0 0 10px", fontSize: fontSize + 6, fontFamily: 'var(--font-serif, "EB Garamond", "Times New Roman", serif)' }}>
                Định lý Cơ bản của Giải tích
              </h3>
              <p style={{ margin: "0 0 12px", fontSize, lineHeight }}>
                Nếu hàm số f(x) liên tục trên đoạn [a, b] và F(x) là một nguyên hàm bất kỳ của f(x), thì tích phân xác định trên [a, b] đúng bằng hiệu F(b) − F(a).
              </p>
              <div
                style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${palette.border}`, fontSize: fontSize + 1, textAlign: "center", overflowX: "auto" }}
                dangerouslySetInnerHTML={{ __html: formulaHtml }}
              />
            </div>
          )}

          {viewMode !== "web" && (
            <div style={{ background: "#cbd5e1", borderRadius: 12, padding: 14, overflowX: "auto" }}>
              <div style={{ fontSize: 10.5, fontFamily: "monospace", color: "#334155", marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
                <span>PRINT A4 SHEET (maxWidth: 794px)</span>
                <span>margin: {printMargin}px</span>
              </div>
              <div
                data-print-a4-width="794px"
                style={{
                  maxWidth: 794,
                  width: "100%",
                  minHeight: 340,
                  margin: "0 auto",
                  background: "#ffffff",
                  color: "#0f172a",
                  boxShadow: "0 6px 20px rgba(15,23,42,0.16)",
                  padding: printMargin,
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ border: showPrintGuides ? "1px dashed #94a3b8" : "none", padding: showPrintGuides ? 12 : 0 }}>
                  <div style={{ fontSize: 10, fontFamily: "monospace", color: "#64748b", marginBottom: 6, borderBottom: "1px solid #e2e8f0", paddingBottom: 4 }}>
                    MDX-Book · Bản in A4 chuẩn (794 × 1123px)
                  </div>
                  <h3 style={{ margin: "10px 0 8px", fontSize: fontSize + 5, fontFamily: 'var(--font-serif, "EB Garamond", "Times New Roman", serif)' }}>
                    Định lý Cơ bản của Giải tích
                  </h3>
                  <p style={{ margin: "0 0 12px", fontSize, lineHeight }}>
                    Nếu hàm số f(x) liên tục trên đoạn [a, b] và F(x) là một nguyên hàm bất kỳ của f(x), thì tích phân xác định trên [a, b] đúng bằng hiệu F(b) − F(a).
                  </p>
                  <div
                    style={{ padding: "10px 14px", borderRadius: 6, background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: fontSize + 1, textAlign: "center", overflowX: "auto" }}
                    dangerouslySetInnerHTML={{ __html: formulaHtml }}
                  />
                </div>
                <div style={{ fontSize: 10, fontFamily: "monospace", color: "#64748b", textAlign: "center", paddingTop: 12 }}>
                  Trang 1 / 12
                </div>
              </div>
            </div>
          )}
        </div>
      }
      inspectorTabs={[{ id: "tuning", label: "Tinh chỉnh trang đọc & in" }]}
      activeInspectorTab="tuning"
      inspectorSlot={
        <div style={{ display: "flex", flexDirection: "column", gap: 18, fontSize: 12.5 }}>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Màu giấy đọc (Classic Paper Theme)</div>
            <ThemeButtons theme={paperTheme as any} onChoose={onChoosePaperTheme} />
            <div style={{ fontSize: 11, color: "var(--ws-ink-3)", marginTop: 6 }}>
              Phong cách <strong>Editorial / Modern / Blueprint / Chalkboard</strong> chọn ở thanh Header.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Cỡ chữ nội dung</span>
              <strong className="ws-mono">{fontSize}px</strong>
            </div>
            <input type="range" min={13} max={20} step={1} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Giãn dòng (Line height)</span>
              <strong className="ws-mono">{lineHeight.toFixed(1)}</strong>
            </div>
            <input type="range" min={1.3} max={2.1} step={0.1} value={lineHeight} onChange={(e) => setLineHeight(Number(e.target.value))} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Lề in A4</span>
              <strong className="ws-mono">{printMargin}px</strong>
            </div>
            <input type="range" min={20} max={64} step={4} value={printMargin} onChange={(e) => setPrintMargin(Number(e.target.value))} />
          </div>

          <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid var(--ws-border)" }}>
            <span>Hiện đường căn lề in A4</span>
            <input type="checkbox" checked={showPrintGuides} onChange={(e) => setShowPrintGuides(e.target.checked)} />
          </label>
        </div>
      }
    />
  );
}
