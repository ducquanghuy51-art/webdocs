import type {ContentEntry, ContentItem} from '@webdocs/domain-visuals/contracts';
import {risingStyle, type TemplateScene} from '../shared';

/** Mục viết bằng một chuỗi thì chuỗi đó là lời giải thích. */
export const toItem = (entry: ContentEntry): ContentItem =>
  typeof entry === 'string' ? {detail: entry} : entry;

export const enter = (scene: TemplateScene, start: number, frames = 16) =>
  risingStyle(scene.progress(start, frames), scene.space(16));

export const hairline = (scene: TemplateScene) =>
  `${Math.max(1, scene.theme.stroke.axis)}px solid ${scene.theme.colors.border}`;

/** Khổ vuông và dọc ít chỗ hơn khổ ngang: cảnh nhiều nội dung dùng cỡ chữ thân bài. */
export const isTight = (scene: TemplateScene, isDense: boolean) => isDense && !scene.stage.isLandscape;

/** Khổ gần vuông vẫn đủ bề ngang cho hai cột. */
export const isSquarish = ({stage}: TemplateScene) => !stage.isLandscape && stage.height / stage.width < 1.3;
