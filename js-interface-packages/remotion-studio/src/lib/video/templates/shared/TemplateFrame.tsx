import React from 'react';
import type {TemplateId, VideoTemplateBaseProps} from '@webdocs/domain-visuals/contracts';
import {LayoutFit} from '../../../layouts/shell/LayoutFit';
import {LayoutNestingContext} from '../../../layouts/shell/useLayoutFrame';
import {TemplateText} from './TemplateText';
import {risingStyle, useTemplateScene, type TemplateScene} from './templateScene';

/** Nhịp của phần đầu; phần thân nên bắt đầu sau `HEADER_FRAMES`. */
export const HEADER_FRAMES = 12;

export interface TemplateFrameProps {
  /** Mã mục đích của template. */
  id: TemplateId;
  data: VideoTemplateBaseProps;
  enterFrames: number;
  holdFrames: number;
  render: (scene: TemplateScene) => React.ReactNode;
}

/** Khung chung của mọi template: phần đầu, phần thân, phần chân, vùng an toàn và thanh tiến độ. */
export const TemplateFrame: React.FC<TemplateFrameProps> = ({
  id,
  data,
  enterFrames,
  holdFrames,
  render,
}) => {
  const {
    chromeVariant = 'standard',
    surfaceMode = 'read',
    density = 'standard',
    headerAlign = 'left',
    opticalCenterLift = headerAlign === 'center',
    delayFrames = 0,
    showProgressBar = true,
    highlights = [],
  } = data;
  const scene = useTemplateScene({delayFrames, enterFrames, holdFrames}, density);
  const {theme, stage, type, unit, space, progress} = scene;
  const {colors, fonts, lineHeights} = theme;
  const margin = space(stage.isPortrait ? 32 : 64);
  // Vùng an toàn của mạng xã hội đã rất cao, chỉ cần thêm một khe nhỏ.
  const marginY = stage.safeArea === 'social-vertical' ? space(12) : margin;
  const {safeInsets: safe} = stage;
  // Khung hẹp: tiêu đề dài nhỏ lại để nằm gọn trên một dòng.
  const titleSize =
    !stage.isLandscape && data.title.length > 24 ? Math.round(type.title * 0.78) : type.title;
  const hasHeader = chromeVariant !== 'immersive';
  const hasFooter = hasHeader && Boolean(data.footer || data.caption || highlights.length > 0);
  const centered = headerAlign === 'center';

  const header = hasHeader ? (
    <header
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: space(12),
        alignItems: centered ? 'center' : 'flex-start',
        textAlign: centered ? 'center' : 'left',
        ...risingStyle(progress(0, HEADER_FRAMES), space(16)),
      }}
    >
      {data.eyebrow && chromeVariant === 'standard' ? (
        <div
          style={{
            fontSize: type.label,
            fontWeight: 600,
            lineHeight: lineHeights.heading,
            color: colors.textSecondary,
          }}
        >
          {data.eyebrow}
        </div>
      ) : null}
      <h1
        style={{
          margin: 0,
          fontFamily: fonts.display,
          fontWeight: fonts.displayWeight,
          fontSize: titleSize,
          lineHeight: lineHeights.display,
          letterSpacing: theme.letterSpacing.display,
          textWrap: 'balance',
        }}
      >
        <TemplateText>{data.title}</TemplateText>
      </h1>
      {data.subtitle ? (
        <div style={{color: colors.textSecondary, textWrap: 'balance'}}>
          <TemplateText>{data.subtitle}</TemplateText>
        </div>
      ) : null}
    </header>
  ) : null;

  const body =
    surfaceMode === 'read' ? (
      render(scene)
    ) : (
      <div
        style={{
          padding: space(32),
          borderRadius: theme.radius.lg,
          background: colors.surface,
          border: `${Math.max(1, theme.stroke.axis)}px solid ${surfaceMode === 'persuade' ? colors.accent : colors.border}`,
          boxShadow: surfaceMode === 'operate' ? theme.effects.elevationShadows.sm : undefined,
        }}
      >
        {render(scene)}
      </div>
    );

  return (
    <div
      data-video-scene-purpose={id}
      data-video-scene-surface={surfaceMode}
      data-video-scene-chrome={chromeVariant}
      data-video-scene-density={density}
      style={
        {
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          paddingTop: safe.top + marginY,
          paddingRight: safe.right + margin,
          paddingBottom: safe.bottom + marginY,
          paddingLeft: safe.left + margin,
          display: 'flex',
          flexDirection: 'column',
          gap: space(24),
          fontFamily: fonts.body,
          fontSize: type.body,
          lineHeight: lineHeights.body,
          color: colors.textPrimary,
          '--remotion-ui-font': fonts.body,
        } as React.CSSProperties
      }
    >
      <LayoutNestingContext.Provider value>
        <LayoutFit
          frame={scene}
          gap={space(32)}
          smallestText={type.label}
          grow={{shortSide: Math.min(stage.width, stage.height), headline: Math.round(type.body * 1.4)}}
          style={opticalCenterLift && !hasFooter ? {paddingBottom: Math.round(stage.height * 0.05)} : undefined}
        >
          {header}
          {body}
          {data.children}
        </LayoutFit>
      </LayoutNestingContext.Provider>
      {hasFooter ? (
        <footer
          style={{
            flexShrink: 0,
            display: 'flex',
            flexWrap: 'wrap',
            gap: `${space(8)}px ${space(32)}px`,
            justifyContent: centered ? 'center' : 'flex-start',
            fontSize: type.label,
            lineHeight: lineHeights.heading,
            color: colors.textSecondary,
          }}
        >
          {highlights.length > 0 ? (
            <ul
              style={{
                margin: 0,
                padding: 0,
                listStyle: 'none',
                display: 'flex',
                flexWrap: 'wrap',
                gap: `${space(8)}px ${space(32)}px`,
                fontWeight: 600,
                color: colors.textPrimary,
              }}
            >
              {highlights.map((text, index) => (
                <li
                  key={text}
                  style={risingStyle(progress(enterFrames - 16 + index * 4, 16), space(12))}
                >
                  <TemplateText>{text}</TemplateText>
                </li>
              ))}
            </ul>
          ) : null}
          {data.caption ? (
            <div>
              <TemplateText>{data.caption}</TemplateText>
            </div>
          ) : null}
          {data.footer ? <div>{data.footer}</div> : null}
        </footer>
      ) : null}
      {showProgressBar && chromeVariant === 'standard' ? (
        <div
          data-video-scene-progress={scene.elapsed.toFixed(4)}
          style={{
            position: 'absolute',
            left: 0,
            bottom: 0,
            width: `${(scene.elapsed * 100).toFixed(2)}%`,
            height: Math.max(3, Math.round(6 * unit)),
            background: colors.accent,
          }}
        />
      ) : null}
    </div>
  );
};
