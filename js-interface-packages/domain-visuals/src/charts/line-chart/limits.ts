import type { LineChartSeries } from './types.js';

/** Bằng số màu chuỗi của theme; nhiều hơn thì phải lặp màu và kiểu nét. */
export const MAX_SERIES = 6;

/** Nhiều điểm hơn thì các ký hiệu dính nhau, chỉ còn vẽ đường. */
const MAX_MARKED_POINTS = 30;

/** Số liệu rời thì điểm nào cũng có ký hiệu; đường cong chỉ đánh dấu điểm cuối. */
export const marksEveryPoint = ({ kind = 'data', points }: LineChartSeries) =>
  kind === 'data' && points.length <= MAX_MARKED_POINTS;
