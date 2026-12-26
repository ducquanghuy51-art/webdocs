import {createElement} from 'react';
import type React from 'react';
import type {ContentEntry} from '@webdocs/domain-visuals/contracts';
import type {TemplateScene} from '../shared';

/** Mục viết bằng chuỗi hoặc đối tượng, đưa về cùng một dạng. */
export function readEntry(entry: ContentEntry | (ContentEntry & {durationLabel?: string})): {
  title: string;
  detail?: string;
  badge?: string;
  emphasis?: boolean;
  durationLabel?: string;
} {
  if (typeof entry === 'string') return {title: entry};
  const item = entry as {title?: string; detail?: string; badge?: string; emphasis?: boolean; durationLabel?: string};
  return item.title ? {...item, title: item.title} : {...item, title: item.detail ?? '', detail: undefined};
}

export const Remaining: React.FC<{scene: TemplateScene; count: number}> = ({scene, count}) =>
  count > 0
    ? createElement(
        'div',
        {style: {fontSize: scene.type.label, color: scene.theme.colors.textSecondary}},
        `+${count} mục khác`,
      )
    : null;

export const hairline = (scene: TemplateScene) =>
  `${Math.max(1, scene.theme.stroke.axis)}px solid ${scene.theme.colors.border}`;
