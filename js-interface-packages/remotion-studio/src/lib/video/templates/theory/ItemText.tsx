import React from 'react';
import type {ContentItem} from '@webdocs/domain-visuals/contracts';
import {TemplateText, type TemplateScene} from '../shared';

export interface ItemTextProps {
  scene: TemplateScene;
  item: ContentItem;
  titleSize: number;
  detailSize: number;
}

/** Tiêu đề và lời giải thích của một mục. */
export const ItemText: React.FC<ItemTextProps> = ({scene, item, titleSize, detailSize}) => (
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
