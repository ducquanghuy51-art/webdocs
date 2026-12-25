'use client';

import type { CSSProperties, ReactNode } from 'react';
import type { SlideTemplateBaseProps } from '@webdocs/domain-visuals/contracts';
import { themeCssVars } from '@webdocs/scene-renderer/theme';
import { SlideThemeProvider, useSlideTheme } from '../../../core/tokens';
import { SlideLayoutShell } from '../../../layouts/shell';
import { SlideRichMathText } from '../../../primitives/typography/SlideRichMathText';
import { FitBody } from './FitBody';

export interface SlideTemplateFrameProps extends Partial<SlideTemplateBaseProps> {
  /** Mã mục đích, ví dụ `concept-definition`. */
  readonly purpose: string;
  readonly ariaLabel: string;
  readonly children: ReactNode;
}

/** Một dòng, quá dài thì cắt bằng dấu ba chấm thay vì đẩy khung. */
const ONE_LINE: CSSProperties = { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };

/**
 * Phần khung chung của mọi template slide: nền theo theme, dòng đầu (`eyebrow`, `sectionCode`),
 * tiêu đề, phụ đề và chân (`footer`, `source`, `sectionTag`). Template chỉ viết phần nội dung.
 */
export function SlideTemplateFrame(props: SlideTemplateFrameProps) {
  const theme = useSlideTheme(props.theme);
  return (
    <SlideThemeProvider theme={theme.id}>
      <section
        data-slide-theme={theme.id}
        data-template-purpose={props.purpose}
        aria-label={props.ariaLabel}
        className={theme.id === 'blueprint' ? 'blueprint-grid' : undefined}
        style={{
          ...(themeCssVars(theme) as CSSProperties),
          width: '100%',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'left',
          backgroundColor: theme.colors.background,
          color: theme.colors.textPrimary,
          fontFamily: theme.fonts.body,
        }}
      >
        {/* KaTeX mặc định 1.21em, to hơn hẳn chữ xung quanh. */}
        <style>{'[data-template-purpose] .katex { font-size: 1.08em; }'}</style>
        <FrameContent {...props} />
      </section>
    </SlideThemeProvider>
  );
}

function FrameContent({ eyebrow, sectionCode, title, subtitle, footer, source, sectionTag, children }: SlideTemplateFrameProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const small: CSSProperties = { fontSize: textSizes.caption, color: colors.textSecondary, lineHeight: 1.4 };

  const header =
    eyebrow || sectionCode || title ? (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[8] }}>
        {eyebrow || sectionCode ? (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: spacing[24] }}>
            <span style={{ ...ONE_LINE, fontSize: textSizes.label, fontWeight: 600, color: colors.textSecondary }}>
              {eyebrow}
            </span>
            <span style={{ flexShrink: 0, fontSize: textSizes.label, fontFamily: theme.fonts.mono, color: colors.textSecondary }}>
              {sectionCode}
            </span>
          </div>
        ) : null}
        {title ? (
          <h1
            style={{
              margin: 0,
              fontFamily: theme.fonts.display,
              fontWeight: theme.fonts.displayWeight,
              /* Tiêu đề dài nhỏ hơn một nấc để khỏi chiếm hai dòng. */
              fontSize: title.length > 40 ? Math.round(textSizes.title * 0.85) : textSizes.title,
              lineHeight: theme.lineHeights.display,
              letterSpacing: theme.letterSpacing.display,
              textWrap: 'balance',
            }}
          >
            <SlideRichMathText content={title} lineHeight={theme.lineHeights.display} />
          </h1>
        ) : null}
        {subtitle ? (
          <SlideRichMathText
            content={subtitle}
            fontSize={textSizes.body}
            lineHeight={1.4}
            style={{ color: colors.textSecondary }}
          />
        ) : null}
      </div>
    ) : null;

  const bottom =
    footer || source || sectionTag ? (
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          gap: `${spacing[4]}px ${spacing[24]}px`,
          paddingTop: spacing[12],
          borderTop: `${theme.stroke.grid}px solid ${colors.border}`,
        }}
      >
        {footer ? <div style={{ ...small, minWidth: 0 }}>{footer}</div> : null}
        {source ? <div style={{ ...small, flex: '1 1 0', minWidth: 240 }}>{source}</div> : null}
        {sectionTag ? <div style={{ ...small, flexShrink: 0, marginLeft: 'auto' }}>{sectionTag}</div> : null}
      </div>
    ) : null;

  return (
    <SlideLayoutShell header={header} footer={bottom} gap={24}>
      <FitBody>{children}</FitBody>
    </SlideLayoutShell>
  );
}
