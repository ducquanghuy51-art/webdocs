import type {ContentEntry, ContentItem} from '@webdocs/domain-visuals/contracts';
import type {TemplateScene} from '../shared';

/** Nhịp chung của nhóm phân tích: thân cảnh bắt đầu ngay sau tiêu đề. */
export const BODY_START = 20;
export const ITEM_FRAMES = 18;

/** Mốc dựng xong cảnh khi có `count` nhịp nối tiếp nhau. */
export const endOfBeats = (count: number, stagger: number) =>
  BODY_START + Math.max(0, count - 1) * stagger + ITEM_FRAMES;

/** Mục viết bằng một chuỗi được coi là chỉ có tiêu đề. */
export const toItem = (entry: ContentEntry): ContentItem =>
  typeof entry === 'string' ? {title: entry} : entry;

/** Khung vuông và khung dọc không đủ chỗ xếp nhiều cột. */
export const isNarrow = ({stage}: TemplateScene) => stage.width / stage.height < 1.2;

/** Khung vuông và 4:5: thấp nhưng không quá hẹp, vẫn đặt được hai cột. */
export const isSquarish = ({stage}: TemplateScene) => {
  const aspect = stage.width / stage.height;
  return aspect > 0.7 && aspect < 1.2;
};
