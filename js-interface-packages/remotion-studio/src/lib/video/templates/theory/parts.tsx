import React from 'react';
import type {ContentEntry, ContentItem} from '@webdocs/domain-visuals/contracts';
import {risingStyle, TemplateText, type TemplateScene} from '../shared';

/** Mục viết bằng một chuỗi thì chuỗi đó là lời giải thích. */
export const toItem = (entry: ContentEntry): ContentItem =>
  typeof entry === 'string' ? {detail: entry} : entry;

export const enter = (scene: TemplateScene, start: number, frames = 16) =>
  risingStyle(scene.progress(start, frames), scene.space(16));

/** Nhãn phần, nhỏ và lùi lại phía sau nội dung. */
export const SectionLabel: React.FC<{scene: TemplateScene; color?: string; children: React.ReactNode}> = ({
  scene,
  color,
  children,
}) => (
  <div
    style={{
      fontSize: scene.type.body,
      fontWeight: 600,
      lineHeight: scene.theme.lineHeights.heading,
      color: color ?? scene.theme.colors.textSecondary,
    }}
  >
    {children}
  </div>
);

/** Tiêu đề và lời giải thích của một mục. */
export const ItemText: React.FC<{
  scene: TemplateScene;
  item: ContentItem;
  titleSize: number;
  detailSize: number;
}> = ({scene, item, titleSize, detailSize}) => (
  <div style={{display: 'grid', gap: scene.space(8), alignContent: 'start', minWidth: 0}}>
    {item.title ? (
      <div
        style={{
          fontFamily: scene.theme.fonts.display,
          fontWeight: scene.theme.fonts.displayWeight,
          fontSize: titleSize,
          lineHeight: scene.theme.lineHeights.heading,
          color: item.emphasis ? scene.theme.colors.accent : scene.theme.colors.textPrimary,
          textWrap: 'balance',
        }}
      >
        <TemplateText>{item.title}</TemplateText>
      </div>
    ) : null}
    {item.detail ? (
      <div style={{fontSize: detailSize, textWrap: 'pretty'}}>
        <TemplateText>{item.detail}</TemplateText>
      </div>
    ) : null}
  </div>
);

/** Số thứ tự trong vòng tròn; mục đang được nhấn thì tô kín. */
export const NumberDot: React.FC<{scene: TemplateScene; value: React.ReactNode; active?: boolean; size: number}> = ({
  scene,
  value,
  active,
  size,
}) => (
  <span
    style={{
      flexShrink: 0,
      width: size * 1.7,
      height: size * 1.7,
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box',
      border: `${scene.theme.stroke.emphasis}px solid ${scene.theme.colors.accent}`,
      background: active ? scene.theme.colors.accent : 'transparent',
      color: active ? scene.theme.colors.background : scene.theme.colors.accent,
      fontSize: size,
      fontWeight: 600,
      lineHeight: 1,
    }}
  >
    {value}
  </span>
);

export const hairline = (scene: TemplateScene) =>
  `${Math.max(1, scene.theme.stroke.axis)}px solid ${scene.theme.colors.border}`;

/** Khổ vuông và dọc ít chỗ hơn khổ ngang: cảnh nhiều nội dung dùng cỡ chữ thân bài. */
export const isTight = (scene: TemplateScene, isDense: boolean) => isDense && !scene.stage.isLandscape;

/** Khổ gần vuông vẫn đủ bề ngang cho hai cột. */
export const isSquarish = ({stage}: TemplateScene) => !stage.isLandscape && stage.height / stage.width < 1.3;
