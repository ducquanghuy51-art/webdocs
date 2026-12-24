"use client";

import type { ComponentType } from "react";
import type { DomainLatexMode, VisualThemeInput } from "@webdocs/domain-visuals/theme";
import { getCoreRenderer } from "@webdocs/domain-visuals/renderers";

import type { DomainFigureBlock, DomainVisualComponentName } from "../../../schema/blocks.ts";
import type { BookThemeId } from "../../../schema/document.ts";
import { useBookStyle } from "../../core/runtime/book-style-context.tsx";

export const BOOK_TO_DOMAIN_THEME: Record<BookThemeId, VisualThemeInput> = {
  editorial: "book-classic",
  modern: "book-modern",
  blueprint: "book-notebook",
  chalkboard: "chalkboard",
};

export interface BookCoreRendererShellProps {
  readonly component: DomainVisualComponentName | string;
  readonly data: Record<string, unknown>;
  readonly bookTheme?: BookThemeId;
  readonly width?: number;
  readonly alt?: string;
  readonly domain?: string;
  readonly latexMode?: DomainLatexMode;
}

/**
 * Book & Print Shell: renders any @webdocs/domain-visuals/renderers component
 * at static progress = 1 with book theme resolution and print-friendly layout.
 */
export function BookCoreRendererShell({
  component,
  data,
  bookTheme,
  width,
  alt,
  domain,
  latexMode = "svg-foreign-object",
}: BookCoreRendererShellProps) {
  const contextStyle = useBookStyle();
  const activeStyle = bookTheme ?? contextStyle;
  const theme = BOOK_TO_DOMAIN_THEME[activeStyle] ?? "book-classic";
  const resolvedLatexMode = (data.latexMode as DomainLatexMode | undefined) ?? latexMode;
  const Renderer = getCoreRenderer(component) as ComponentType<Record<string, unknown>> | undefined;

  if (!Renderer) {
    return (
      <div data-part="domain-figure-missing" data-medium="book" data-component={component}>
        Không tìm thấy renderer cho {component}
      </div>
    );
  }

  return (
    <div
      data-part="domain-figure"
      data-medium="book"
      data-domain={domain}
      data-component={component}
      role="img"
      aria-label={alt}
      style={{
        maxWidth: width ?? 760,
        margin: "0 auto",
        width: "100%",
      }}
    >
      <Renderer
        {...data}
        theme={theme}
        medium="book"
        progress={1}
        latexMode={resolvedLatexMode}
        {...(width ? { width } : {})}
      />
    </div>
  );
}

export interface DomainFigureViewProps {
  domainFigure: DomainFigureBlock;
  /** Cho phép truyền trực tiếp theme sách (hữu ích trong test hoặc preview độc lập). */
  bookTheme?: BookThemeId;
}

export function DomainFigureView({ domainFigure, bookTheme }: DomainFigureViewProps) {
  return (
    <BookCoreRendererShell
      component={domainFigure.component}
      data={domainFigure.data}
      bookTheme={bookTheme}
      width={domainFigure.width}
      alt={domainFigure.alt}
      domain={domainFigure.domain}
    />
  );
}
