import React from 'react';
import {useSafeFrame, useSafeVideoConfig, useRenderCapabilities,
  useVideoTheme} from '@lib/core';
import {interpolate, spring} from 'remotion';
import {CodeContextProvider} from '../contexts/CodeContext';
import {
  CodeLanguage,
  CodeToken,
  CodeTokenizer,
  getTokenizerForLanguage,
  inferCodeLanguage,
  tokenizeCodeLine,
} from '../tokenizers';

export type {CodeLanguage, CodeToken, CodeTokenizer};
export {tokenizeCodeLine};

export interface CodeWindowTab {
  id: string;
  filename: string;
  languageLabel?: string;
  modified?: boolean;
}

export interface CodeWindowProps {
  filename?: string;
  languageLabel?: string;
  language?: CodeLanguage;
  tabs?: CodeWindowTab[];
  activeTabId?: string;
  showWindowControls?: boolean;
  footer?: React.ReactNode;
  maxVisibleLines?: number;
  scrollToLine?: number;
  scrollOffsetLines?: number;
  paddingTop?: number;
  paddingBottom?: number;
  tokenizeLine?: CodeTokenizer;
  children: React.ReactNode;
  width?: number | string;
  fontSize?: number;
  lineHeight?: number;
  style?: React.CSSProperties;
}

export const CodeWindow: React.FC<CodeWindowProps> = ({
  filename = 'index.tsx',
  languageLabel = 'TypeScript',
  language,
  tabs,
  activeTabId,
  showWindowControls = false,
  footer,
  maxVisibleLines,
  scrollToLine,
  scrollOffsetLines: scrollOffsetLinesProp,
  paddingTop = 24,
  paddingBottom = 24,
  tokenizeLine,
  children,
  width = 1120,
  fontSize = 24,
  lineHeight = 40,
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const activeTab =
    tabs && tabs.length > 0
      ? tabs.find((tab) => tab.id === activeTabId) ?? tabs[0]
      : undefined;

  const resolvedFilename = activeTab?.filename ?? filename;
  const resolvedLanguageLabel = activeTab?.languageLabel ?? languageLabel;
  const resolvedLanguage =
    language ?? inferCodeLanguage(resolvedFilename, resolvedLanguageLabel);
  const resolvedTokenizer = tokenizeLine ?? getTokenizerForLanguage(resolvedLanguage);

  let scrollOffsetLines = scrollOffsetLinesProp ?? 0;
  if (
    scrollOffsetLinesProp === undefined &&
    maxVisibleLines &&
    maxVisibleLines > 0 &&
    scrollToLine &&
    scrollToLine > 1
  ) {
    const targetOffset = Math.max(0, scrollToLine - Math.max(1, Math.ceil(maxVisibleLines * 0.45)));
    const scrollProgress = (reducedMotion ? 1 : spring({
      frame,
      fps,
      config: {damping: 22, stiffness: 120},
    }));
    scrollOffsetLines = interpolate(scrollProgress, [0, 1], [0, targetOffset]);
  }

  const windowStyle: React.CSSProperties = {
    width,
    maxWidth: '100%',
    backgroundColor: theme.colors.codeBackground,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 14,
    fontFamily: theme.fonts.mono,
    fontSize,
    lineHeight: `${lineHeight}px`,
    boxSizing: 'border-box',
    ...style,
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    padding: tabs && tabs.length > 0 ? '0 22px 0 18px' : '14px 22px',
    minHeight: 50,
    backgroundColor: theme.colors.surfaceElevated,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
    borderBottom: `1px solid ${theme.colors.borderSubtle}`,
    fontFamily: theme.fonts.body,
    boxSizing: 'border-box',
  };

  const bodyStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    boxSizing: 'border-box',
  };

  const viewportHeight =
    maxVisibleLines && maxVisibleLines > 0
      ? maxVisibleLines * lineHeight + paddingTop + paddingBottom
      : undefined;

  const viewportStyle: React.CSSProperties = viewportHeight
    ? {
        position: 'relative',
        width: '100%',
        height: viewportHeight,
        clipPath: 'inset(0px -2000px 0px -2000px)',
        boxSizing: 'border-box',
      }
    : {
        position: 'relative',
        width: '100%',
        boxSizing: 'border-box',
      };

  const scrollTrackStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    transform:
      scrollOffsetLines > 0
        ? `translateY(${-scrollOffsetLines * lineHeight}px)`
        : undefined,
    boxSizing: 'border-box',
  };

  return (
    <div style={windowStyle}>
      <div style={headerStyle}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            minWidth: 0,
            flex: 1,
          }}
        >
          {showWindowControls && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 7,
                flexShrink: 0,
              }}
              aria-hidden="true"
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: theme.colors.tones.danger.ink,
                  opacity: 0.85,
                }}
              />
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: theme.colors.tones.warning.ink,
                  opacity: 0.85,
                }}
              />
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: theme.colors.tones.success.ink,
                  opacity: 0.85,
                }}
              />
            </div>
          )}

          {tabs && tabs.length > 0 ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'stretch',
                gap: 4,
                overflowX: 'hidden',
              }}
            >
              {tabs.map((tab) => {
                const isActive = tab.id === activeTab?.id;
                return (
                  <div
                    key={tab.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                      padding: '13px 16px',
                      fontSize: 16,
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? theme.colors.textPrimary : theme.colors.textSecondary,
                      backgroundColor: isActive ? theme.colors.codeBackground : 'transparent',
                      borderBottom: isActive
                        ? `2px solid ${theme.colors.accent}`
                        : '2px solid transparent',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span>{tab.filename}</span>
                    {tab.modified && (
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          backgroundColor: theme.colors.tones.warning.ink,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <span
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: theme.colors.textSecondary,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {resolvedFilename}
            </span>
          )}
        </div>

        <span
          style={{
            fontSize: 15,
            color: theme.colors.textSecondary,
            flexShrink: 0,
            whiteSpace: 'nowrap',
          }}
        >
          {resolvedLanguageLabel}
        </span>
      </div>

      <div style={bodyStyle}>
        <CodeContextProvider
          value={{
            fontSize,
            lineHeight,
            paddingTop,
            paddingBottom,
            scrollOffsetLines,
            language: resolvedLanguage,
            tokenizeLine: resolvedTokenizer,
          }}
        >
          <div style={viewportStyle}>
            <div style={scrollTrackStyle}>{children}</div>
          </div>
        </CodeContextProvider>
      </div>

      {footer && (
        <div
          style={{
            padding: '10px 22px',
            backgroundColor: theme.colors.surfaceElevated,
            borderTop: `1px solid ${theme.colors.borderSubtle}`,
            borderBottomLeftRadius: 13,
            borderBottomRightRadius: 13,
            fontFamily: theme.fonts.body,
            fontSize: 15,
            color: theme.colors.textSecondary,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
};
