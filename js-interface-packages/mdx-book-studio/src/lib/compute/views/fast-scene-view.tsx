"use client";

import { useState } from "react";
import { UnifiedSceneView, type InterfaceThemeName } from "@webdocs/scene-renderer";

import type { FastSceneBlock } from "../../../schema/blocks.ts";
import type { BookThemeId } from "../../../schema/document.ts";
import { useBookStyle } from "../../core/runtime/book-style-context.tsx";

type UnifiedSceneProp = Parameters<typeof UnifiedSceneView>[0]["scene"];

const BOOK_TO_UNIFIED_THEME: Record<BookThemeId, InterfaceThemeName> = {
  editorial: "book-classic",
  modern: "book-modern",
  blueprint: "book-notebook",
  chalkboard: "book-chalkboard",
};

/** Hình được phóng tối đa chừng này lần cỡ gốc, khớp quy ước của Figure. */
const FIGURE_SCALE = 1.5;

export interface FastSceneViewProps {
  fastScene: FastSceneBlock;
  /** Cho phép truyền trực tiếp theme sách (hữu ích trong test hoặc preview độc lập). */
  bookTheme?: BookThemeId;
}

export function FastSceneView({ fastScene, bookTheme }: FastSceneViewProps) {
  const contextStyle = useBookStyle();
  const activeStyle = bookTheme ?? contextStyle;
  const unifiedTheme = BOOK_TO_UNIFIED_THEME[activeStyle];

  const layerCount = fastScene.scene?.layers?.length ?? 0;
  const hasSteps = layerCount >= 2;
  const [showAll, setShowAll] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);

  const stepLabel =
    !showAll && fastScene.steps?.[stepIndex]
      ? fastScene.steps[stepIndex]
      : undefined;

  const maxWidth = Math.round(fastScene.width * FIGURE_SCALE);

  return (
    <div
      data-part="fast-scene"
      data-engine={fastScene.engine}
      style={{ maxWidth, margin: "0 auto", width: "100%" }}
    >
      <div data-part="fast-scene-interactive">
        {fastScene.scene ? (
          <UnifiedSceneView
            scene={fastScene.scene as unknown as UnifiedSceneProp}
            theme={unifiedTheme}
            playback={hasSteps && !showAll ? { stepIndex, progress: 1 } : { progress: 1 }}
            latexOverlay={{ enabled: true, mode: "dom-overlay" }}
            interactive={Boolean(fastScene.interactive)}
            fallbackSvg={fastScene.fallbackSvg}
            ariaLabel={fastScene.alt}
          />
        ) : (
          <div
            data-part="art"
            role="img"
            aria-label={fastScene.alt}
            dangerouslySetInnerHTML={{ __html: fastScene.fallbackSvg }}
          />
        )}
      </div>

      {/* Bản SVG/SceneIR tĩnh dùng khi in ấn hoặc xuất PDF để luôn hiện đủ các lớp sắc nét. */}
      {fastScene.scene ? (
        <div
          data-part="fast-scene-print-fallback"
          role="img"
          aria-label={fastScene.alt}
        >
          <UnifiedSceneView
            scene={fastScene.scene as unknown as UnifiedSceneProp}
            theme={unifiedTheme}
            playback={{ progress: 1 }}
            latexOverlay={{ enabled: true, mode: "dom-overlay" }}
            interactive={false}
            fallbackSvg={fastScene.fallbackSvg}
            ariaLabel={fastScene.alt}
          />
        </div>
      ) : (
        <div
          data-part="fast-scene-print-fallback"
          role="img"
          aria-label={fastScene.alt}
          dangerouslySetInnerHTML={{ __html: fastScene.fallbackSvg }}
        />
      )}

      {hasSteps ? (
        <div
          data-part="fast-scene-controls"
          role="group"
          aria-label="Điều khiển bước dựng hình"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5em",
            marginTop: "0.6em",
            fontFamily: "var(--font-ui)",
            fontSize: "0.82em",
            color: "var(--muted)",
          }}
        >
          <button
            type="button"
            disabled={showAll || stepIndex <= 0}
            onClick={() => {
              setShowAll(false);
              setStepIndex((prev) => Math.max(0, prev - 1));
            }}
            style={{
              padding: "0.25em 0.7em",
              borderRadius: "4px",
              border: "1px solid var(--line)",
              background: "transparent",
              color: "var(--text)",
              font: "inherit",
              cursor: showAll || stepIndex <= 0 ? "default" : "pointer",
              opacity: showAll || stepIndex <= 0 ? 0.5 : 1,
            }}
          >
            Trước
          </button>

          <span data-part="fast-scene-step-status" style={{ minWidth: "7.5em", textAlign: "center" }}>
            {showAll
              ? `Đầy đủ (${layerCount} lớp)`
              : `Bước ${stepIndex + 1}/${layerCount}${stepLabel ? ` · ${stepLabel}` : ""}`}
          </span>

          <button
            type="button"
            disabled={!showAll && stepIndex >= layerCount - 1}
            onClick={() => {
              if (showAll) {
                setShowAll(false);
                setStepIndex(0);
              } else {
                setStepIndex((prev) => Math.min(layerCount - 1, prev + 1));
              }
            }}
            style={{
              padding: "0.25em 0.7em",
              borderRadius: "4px",
              border: "1px solid var(--line)",
              background: "transparent",
              color: "var(--text)",
              font: "inherit",
              cursor: !showAll && stepIndex >= layerCount - 1 ? "default" : "pointer",
              opacity: !showAll && stepIndex >= layerCount - 1 ? 0.5 : 1,
            }}
          >
            Sau
          </button>

          <button
            type="button"
            aria-pressed={showAll}
            onClick={() => {
              if (showAll) {
                setShowAll(false);
                setStepIndex(0);
              } else {
                setShowAll(true);
              }
            }}
            style={{
              padding: "0.25em 0.7em",
              borderRadius: "4px",
              border: "1px solid var(--line)",
              background: showAll ? "var(--accent)" : "transparent",
              color: showAll ? "var(--bg)" : "var(--text)",
              font: "inherit",
              cursor: "pointer",
            }}
          >
            {showAll ? "Xem từng bước" : "Xem tất cả"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
