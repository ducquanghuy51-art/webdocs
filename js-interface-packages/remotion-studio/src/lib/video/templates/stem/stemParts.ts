import {HEADER_FRAMES, type TemplateScene} from '../shared';

/** Nhịp chung: công thức và hình dựng trước, các dòng chữ theo sau. */
export const FIGURE_START = HEADER_FRAMES + 8;
export const FIGURE_FRAMES = 60;
export const ROWS_START = FIGURE_START + 36;

export const stemEnterFrames = (rows: number, stagger: number) =>
  Math.max(FIGURE_START + FIGURE_FRAMES, ROWS_START + rows * stagger + 20);

export const isWide = ({stage}: TemplateScene) => stage.width / stage.height >= 1.4;

/** Thuộc tính chung của các khối trong nhóm. */
export interface StemPartsProps {
  scene: TemplateScene;
}

/** Khung vuông và 4:5: thiếu chiều cao hơn cả khung ngang lẫn khung dọc. */
export const isSquarish = ({stage}: TemplateScene) =>
  stage.width / stage.height < 1.4 && stage.width / stage.height > 0.7;
