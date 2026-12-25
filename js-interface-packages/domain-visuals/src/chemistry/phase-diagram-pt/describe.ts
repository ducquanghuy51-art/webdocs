import { PHASE_NAMES, phaseAt, phaseBoundaries, phaseNamed } from './model.js';
import type { PhaseDiagramPTData } from './types.js';

export function describePhaseDiagramPT(data: PhaseDiagramPTData): string {
  const boundaries = phaseBoundaries(data);
  const slope = boundaries.meltingTop.x - data.triplePoint.t;
  const { state } = data;
  const lean = slope < 0 ? 'dốc âm: tăng áp suất thì chất nóng chảy ở nhiệt độ thấp hơn' : slope > 0 ? 'dốc dương' : 'thẳng đứng';
  return [
    `Giản đồ pha áp suất – nhiệt độ${data.substance ? ` của ${data.substance}` : ''}: ba vùng rắn, lỏng, khí gặp nhau ở điểm ba.`,
    `Đường nóng chảy ${lean}. Đường hóa hơi dừng ở điểm tới hạn.`,
    ...(state
      ? [`Trạng thái đang xét${state.label && !phaseNamed(state.label) ? ` (${state.label})` : ''} nằm trong vùng ${PHASE_NAMES[phaseAt(boundaries, { x: state.t, y: state.p })].toLowerCase()}.`]
      : []),
  ].join(' ');
}
