import { useMemo, useState } from "react";
import { StudioCompilerWorkbench } from "@webdocs/studio-shell";
import {
  CANONICAL_COMPILER_FILENAME,
  CANONICAL_COMPILER_SAMPLE_MDX,
  parseCanonicalCompilerMdx,
} from "@webdocs/domain-visuals/templates";
import katex from "katex";
import type { BookDocument } from "../../schema/document";
import { BookThemeProvider, resolveBookTheme } from "../../lib/book/themes/book-theme.tsx";
import { BookLessonIntroSection } from "../../lib/book/templates/opening/book-lesson-intro-section.tsx";

export interface BookTocEntry {
  folder: string;
  ok: boolean;
  book?: BookDocument;
  warnings?: string[];
  problem?: { message: string; file?: string };
}

function renderInlineMath(text: string): string {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped.replace(/\$([^$]+)\$/g, (_, tex: string) =>
    katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false }),
  );
}

export interface BookTocCompilerLabProps {
  entries: ReadonlyArray<BookTocEntry>;
}

export function BookTocCompilerLab({ entries }: BookTocCompilerLabProps) {
  const [activeTab, setActiveTab] = useState<"compiler" | "toc">("compiler");
  const [source, setSource] = useState<string>(CANONICAL_COMPILER_SAMPLE_MDX);
  const [previewMode, setPreviewMode] = useState<"web" | "a4">("web");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => parseCanonicalCompilerMdx(source), [source]);
  const activeTheme = resolveBookTheme(parsed.frontmatter.theme);
  const errorText = parsed.errors.length > 0 ? parsed.errors.join(" · ") : null;
  const selectedEntry = entries[selectedIdx];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <StudioCompilerWorkbench
      title="Biên dịch MDX"
      statusText={
        activeTab === "toc"
          ? `${entries.length} sách mẫu · READY`
          : errorText
            ? `${parsed.errors.length} lỗi cú pháp`
            : `${parsed.objectives.length + parsed.bodyParagraphs.length + 1} blocks · LIVE`
      }
      statusTone={activeTab === "toc" ? "neutral" : errorText ? "error" : "ok"}
      modeTabs={[
        { id: "compiler", label: "Biên dịch trực tiếp" },
        { id: "toc", label: "Thông số & Tích hợp" },
      ]}
      activeModeTab={activeTab}
      onSelectModeTab={(id) => setActiveTab(id as "compiler" | "toc")}
      toolbarActions={
        activeTab === "compiler" ? (
          <div className="ws-lab-mode-tabs">
            {(
              [
                ["web", "Web"],
                ["a4", "Print A4 (794px)"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`ws-lab-mode-tab${previewMode === id ? " is-active" : ""}`}
                onClick={() => setPreviewMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
        ) : null
      }
      onReset={activeTab === "compiler" ? () => setSource(CANONICAL_COMPILER_SAMPLE_MDX) : undefined}
      onCopy={activeTab === "compiler" ? handleCopy : undefined}
      copied={copied}
      copyLabel="Copy MDX"
      showSplitPane={activeTab === "compiler"}
      editorFilename={CANONICAL_COMPILER_FILENAME}
      editorBadge="MDX + KaTeX"
      editorError={errorText}
      editorSlot={
        <textarea
          value={source}
          onChange={(e) => setSource(e.target.value)}
          spellCheck={false}
        />
      }
      editorFooter={
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            Frontmatter: <strong>{parsed.frontmatter.title}</strong>
          </span>
          <span className="ws-mono" style={{ flexShrink: 0 }}>theme: {parsed.frontmatter.theme}</span>
        </div>
      }
      previewBackground={previewMode === "a4" ? "var(--ws-bg-muted)" : undefined}
      previewSlot={
        <div
          style={{
            maxWidth: previewMode === "a4" ? 794 : 680,
            width: "100%",
            margin: "0 auto",
            borderRadius: previewMode === "a4" ? 4 : 12,
            boxShadow:
              previewMode === "a4"
                ? "0 8px 24px color-mix(in srgb, var(--ws-scrim) 16%, transparent)"
                : "0 4px 16px color-mix(in srgb, var(--ws-scrim) 6%, transparent)",
            overflow: "hidden",
          }}
        >
          <BookThemeProvider theme={parsed.frontmatter.theme}>
            <div
              style={{
                backgroundColor: activeTheme.surface,
                color: activeTheme.textPrimary,
                padding: previewMode === "a4" ? "28px 30px" : "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <BookLessonIntroSection
                anchorId="mo-dau-bai-hoc"
                eyebrow={`${parsed.frontmatter.lessonNumber} · ${parsed.frontmatter.eyebrow}`}
                title={parsed.frontmatter.title}
                lead={parsed.frontmatter.subtitle}
                courseLabel={parsed.frontmatter.courseLabel}
                instructor={parsed.frontmatter.instructor}
                durationLabel={parsed.frontmatter.durationLabel}
                objectives={parsed.objectives}
              />

              {parsed.bodyParagraphs.length > 0 || parsed.formulaLatex ? (
                <div
                  style={{
                    borderRadius: 10,
                    border: `1px solid ${activeTheme.border}`,
                    backgroundColor: activeTheme.surfaceElevated,
                    padding: "16px 18px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: activeTheme.accent,
                    }}
                  >
                    Định nghĩa hình thức (Loop Invariant)
                  </div>
                  {parsed.bodyParagraphs.map((line, idx) => (
                    <p
                      key={idx}
                      style={{
                        margin: 0,
                        fontSize: 14,
                        lineHeight: 1.65,
                        color: activeTheme.textSecondary,
                      }}
                      dangerouslySetInnerHTML={{ __html: renderInlineMath(line) }}
                    />
                  ))}
                  {parsed.formulaLatex ? (
                    <div
                      style={{
                        padding: "12px 14px",
                        borderRadius: 8,
                        border: `1px solid ${activeTheme.border}`,
                        backgroundColor: activeTheme.surface,
                        textAlign: "center",
                        overflowX: "auto",
                      }}
                      dangerouslySetInnerHTML={{
                        __html: katex.renderToString(parsed.formulaLatex, {
                          displayMode: true,
                          throwOnError: false,
                        }),
                      }}
                    />
                  ) : null}
                </div>
              ) : null}
            </div>
          </BookThemeProvider>
        </div>
      }
      previewFooter={
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <span>BookLessonIntroSection + katex.renderToString</span>
          <span className="ws-mono">{previewMode === "a4" ? "A4 Sheet (794px)" : "Web Fluid"}</span>
        </div>
      }
      alternateSlot={
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 16, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, fontSize: 12.5 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: "var(--ws-ink)" }}>
                Thông số & Tích hợp Xuất bản Sách (A4 / Print &amp; Web)
              </div>
              <div style={{ color: "var(--ws-ink-3)", marginTop: 2 }}>
                Khung chuẩn in A4 (794px), biên dịch từ <code>lesson-01.mdx</code> qua <code>BookThemeProvider</code> &amp; <code>BookLessonIntroSection</code>.
              </div>
            </div>
            <span className="ws-mono" style={{ padding: "4px 10px", borderRadius: 8, background: "var(--ws-bg-muted)", border: "1px solid var(--ws-border)" }}>
              {entries.length} sách mẫu khả dụng
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr)", gap: 16 }}>
            <div style={{ background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-ink-3)", marginBottom: 4 }}>
                Danh sách sách mẫu ({entries.length})
              </div>
              {entries.map((entry, idx) => {
                const title = entry.book?.title ?? entry.folder;
                const lessonCount = entry.book?.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0) ?? 0;
                return (
                  <button
                    key={entry.folder}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      borderRadius: 8,
                      border: idx === selectedIdx ? "1.5px solid var(--ws-brand)" : "1px solid var(--ws-border)",
                      background: idx === selectedIdx ? "var(--ws-brand-soft)" : "transparent",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {title}
                      </div>
                      <div style={{ fontSize: 11, fontFamily: "monospace", color: "var(--ws-ink-3)" }}>
                        {entry.folder} · {entry.ok ? "OK" : "ERROR"}
                      </div>
                    </div>
                    <span style={{ fontSize: 11, fontFamily: "monospace", padding: "2px 6px", borderRadius: 6, background: "var(--ws-bg-muted)", color: "var(--ws-ink-2)", flexShrink: 0 }}>
                      {lessonCount} bài
                    </span>
                  </button>
                );
              })}
            </div>
            <div style={{ background: "var(--ws-bg-surface)", border: "1px solid var(--ws-border)", borderRadius: 12, padding: 16 }}>
              {selectedEntry ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{selectedEntry.book?.title ?? selectedEntry.folder}</div>
                  <div style={{ color: "var(--ws-ink-2)", display: "flex", gap: 14, flexWrap: "wrap", fontFamily: "monospace", fontSize: 12 }}>
                    <span>folder: {selectedEntry.folder}</span>
                    <span>chapters: {selectedEntry.book?.chapters.length ?? 0}</span>
                    <span>lessons: {selectedEntry.book?.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0) ?? 0}</span>
                  </div>
                  {selectedEntry.book?.chapters.map((ch) => (
                    <div key={ch.id} style={{ padding: 10, borderRadius: 8, border: "1px solid var(--ws-border)", background: "var(--ws-bg-muted)", fontSize: 12.5 }}>
                      <div style={{ fontWeight: 700, marginBottom: 4 }}>Chương {ch.number}: {ch.title}</div>
                      <ul style={{ margin: 0, paddingLeft: 18, color: "var(--ws-ink-2)" }}>
                        {ch.lessons.map((l) => (
                          <li key={l.id}>{l.title}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ fontSize: 13, color: "var(--ws-ink-3)" }}>Chọn một bộ sách để xem cấu trúc chương.</div>
              )}
            </div>
          </div>
        </div>
      }
    />
  );
}
