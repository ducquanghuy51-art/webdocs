import { useMemo, useState } from "react";
import { StudioLabWorkbench } from "@webdocs/studio-shell";
import katex from "katex";
import { BookThemeProvider } from "../../lib/book/themes/book-theme";

interface SampleBookPage {
  id: string;
  chapter: string;
  title: string;
  lead: string;
  body: string;
  equation: string;
}

const SAMPLE_PAGES: ReadonlyArray<SampleBookPage> = [
  {
    id: "p1",
    chapter: "Chương 1 · Mục 1.1",
    title: "Khái niệm Đạo hàm",
    lead: "Đạo hàm mô tả tốc độ biến thiên tức thời của một hàm số tại điểm x₀.",
    body: "Khi khoảng Δx tiến dần về 0, tỉ số sai phân hội tụ về hệ số góc tiếp tuyến của đồ thị tại điểm đang xét.",
    equation: "f'(x_0) = \\lim_{\\Delta x \\to 0} \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}",
  },
  {
    id: "p2",
    chapter: "Chương 1 · Mục 1.2",
    title: "Ý nghĩa Hình học",
    lead: "Tiếp tuyến tại M(x₀, f(x₀)) có hệ số góc đúng bằng giá trị đạo hàm f'(x₀).",
    body: "Nhờ tính chất này, ta xác định nhanh khoảng đồng biến, nghịch biến và các điểm cực trị của hàm số.",
    equation: "y - f(x_0) = f'(x_0) \\cdot (x - x_0)",
  },
  {
    id: "p3",
    chapter: "Chương 1 · Mục 1.3",
    title: "Quy tắc Tính nhanh",
    lead: "Tổng, tích, thương và đạo hàm hàm hợp là bốn trụ cột tính toán thực hành.",
    body: "Áp dụng tuần tự các quy tắc giúp rút ngắn thời gian giải bài toán tối ưu hóa trong Vật lý và Kinh tế.",
    equation: "(u \\cdot v)' = u'v + uv'",
  },
];

type PagingMode = "paged" | "scroll";
type TransitionStyle = "paper-fade" | "slide-turn" | "instant";

export function PageTurnFlowLab() {
  const [pageIdx, setPageIdx] = useState(0);
  const [mode, setMode] = useState<PagingMode>("paged");
  const [transitionStyle, setTransitionStyle] = useState<TransitionStyle>("paper-fade");
  const [reducedMotion, setReducedMotion] = useState(false);

  const page = SAMPLE_PAGES[pageIdx];
  const progressPct = Math.round(((pageIdx + 1) / SAMPLE_PAGES.length) * 100);
  const equationHtml = useMemo(
    () => katex.renderToString(page.equation, { displayMode: true, throwOnError: false }),
    [page.equation],
  );
  const transitionCss =
    reducedMotion || transitionStyle === "instant"
      ? "none"
      : transitionStyle === "slide-turn"
        ? "transform 280ms ease, opacity 240ms ease"
        : "opacity 220ms ease";

  return (
    <StudioLabWorkbench
      title="Lật trang"
      countLabel={`${SAMPLE_PAGES.length} trang mẫu`}
      toolbarActions={
        <label className="ws-lab-btn" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <input type="checkbox" checked={reducedMotion} onChange={(e) => setReducedMotion(e.target.checked)} />
          <span>reducedMotion</span>
        </label>
      }
      stageSlot={
        <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 740, margin: "0 auto" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: "var(--ws-ink-2)", marginBottom: 6 }}>
              <span>Tiến độ đọc bài</span>
              <span className="ws-mono">Trang {pageIdx + 1}/{SAMPLE_PAGES.length} ({progressPct}%)</span>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: "var(--ws-bg-muted)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progressPct}%`, background: "var(--ws-brand)", transition: transitionCss }} />
            </div>
          </div>

          <BookThemeProvider>
            {mode === "paged" ? (
              <div
                key={page.id}
                style={{
                  padding: 28,
                  borderRadius: 12,
                  border: "1px solid var(--theme-border)",
                  background: "var(--theme-surface)",
                  color: "var(--theme-text-primary)",
                  boxShadow: "0 4px 16px color-mix(in srgb, var(--ws-scrim) 6%, transparent)",
                  transition: transitionCss,
                }}
              >
                <div style={{ fontSize: 11, fontFamily: "monospace", color: "var(--theme-text-secondary)", marginBottom: 8 }}>{page.chapter}</div>
                <h3 style={{ margin: "0 0 10px", fontSize: 22, fontFamily: 'var(--font-serif, "EB Garamond", "Times New Roman", serif)' }}>{page.title}</h3>
                <p style={{ margin: "0 0 10px", fontSize: 15, lineHeight: 1.65, fontWeight: 500 }}>{page.lead}</p>
                <p style={{ margin: "0 0 16px", fontSize: 14.5, lineHeight: 1.7, color: "var(--theme-text-secondary)" }}>{page.body}</p>
                <div
                  role="region"
                  aria-label="Công thức"
                  tabIndex={0}
                  style={{ padding: "12px 16px", borderRadius: 8, background: "var(--theme-background)", textAlign: "center", overflowX: "auto" }}
                  dangerouslySetInnerHTML={{ __html: equationHtml }}
                />
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {SAMPLE_PAGES.map((p, idx) => (
                  <div
                    key={p.id}
                    onClick={() => setPageIdx(idx)}
                    style={{
                      padding: 18,
                      borderRadius: 10,
                      border: idx === pageIdx ? "2px solid var(--ws-brand)" : "1px solid var(--theme-border)",
                      background: "var(--theme-surface)",
                      color: "var(--theme-text-primary)",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontSize: 11, fontFamily: "monospace", color: "var(--theme-text-secondary)", marginBottom: 4 }}>{p.chapter}</div>
                    <h3 style={{ margin: "0 0 6px", fontSize: 17, fontFamily: 'var(--font-serif, "EB Garamond", "Times New Roman", serif)' }}>{p.title}</h3>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: "var(--theme-text-secondary)" }}>{p.lead}</p>
                  </div>
                ))}
              </div>
            )}
          </BookThemeProvider>
        </div>
      }
      transportBar={
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            className="ws-lab-btn"
            disabled={pageIdx === 0}
            onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
            style={{ opacity: pageIdx === 0 ? 0.5 : 1 }}
          >
            ← Trang trước
          </button>
          <span className="ws-mono" style={{ fontSize: 11.5, color: "var(--ws-ink-3)" }}>
            {mode} · {transitionStyle} · {reducedMotion ? "reduced" : "normal"}
          </span>
          <button
            type="button"
            className="ws-lab-btn"
            disabled={pageIdx === SAMPLE_PAGES.length - 1}
            onClick={() => setPageIdx((i) => Math.min(SAMPLE_PAGES.length - 1, i + 1))}
            style={{ opacity: pageIdx === SAMPLE_PAGES.length - 1 ? 0.5 : 1 }}
          >
            Trang sau →
          </button>
        </div>
      }
      inspectorTabs={[{ id: "controls", label: "Điều khiển luồng đọc" }]}
      activeInspectorTab="controls"
      inspectorSlot={
        <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 12.5 }}>
          <div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Chế độ đọc</div>
            <div className="ws-lab-mode-tabs" style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              {(
                [
                  ["paged", "Lật trang"],
                  ["scroll", "Cuộn liên tục"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`ws-lab-mode-tab${mode === id ? " is-active" : ""}`}
                  onClick={() => setMode(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Hiệu ứng chuyển trang</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {(
                [
                  ["paper-fade", "Paper Fade"],
                  ["slide-turn", "Slide Turn"],
                  ["instant", "Instant"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="ws-lab-btn"
                  style={
                    transitionStyle === id
                      ? { background: "var(--ws-accent)", color: "var(--ws-accent-ink)", borderColor: "var(--ws-accent)" }
                      : undefined
                  }
                  onClick={() => setTransitionStyle(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Mục lục nhanh</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {SAMPLE_PAGES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  style={{
                    textAlign: "left",
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: idx === pageIdx ? "1.5px solid var(--ws-brand)" : "1px solid var(--ws-border)",
                    background: idx === pageIdx ? "var(--ws-brand-soft)" : "var(--ws-bg-surface)",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: 10.5, fontFamily: "monospace", color: "var(--ws-ink-3)" }}>{p.chapter}</div>
                  <div style={{ fontWeight: 600 }}>{p.title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
}
