import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnFigure, DrawnSegment } from '../../contracts/science.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { DISTANCE_RATIO, imageOf } from './model.js';
import type { RayOpticsBenchData } from './types.js';

type Rule = ScienceRule<RayOpticsBenchData>;

const checkSign: Rule['check'] = ({ focalLength, lensKind }) => {
  if (!lensKind || lensKind === (focalLength > 0 ? 'converging' : 'diverging')) return [];
  const message =
    lensKind === 'converging'
      ? 'Thấu kính hội tụ có tiêu cự dương; tiêu cự âm là thấu kính phân kỳ.'
      : 'Thấu kính phân kỳ có tiêu cự âm: thêm dấu trừ vào tiêu cự.';
  return [{ path: 'focalLength', message }];
};

const checkReadable: Rule['check'] = ({ focalLength, objectDistance }) => {
  const ratio = objectDistance / Math.abs(focalLength);
  return ratio < DISTANCE_RATIO.min || ratio > DISTANCE_RATIO.max
    ? [
        {
          path: 'objectDistance',
          message: `Vật phải cách thấu kính từ ${formatNumberVi(DISTANCE_RATIO.min)} đến ${DISTANCE_RATIO.max} lần tiêu cự thì hình mới đọc được, đang là ${formatNumberVi(ratio, 3)} lần.`,
        },
      ]
    : [];
};

const only = (drawing: DrawnFigure, part: string) => drawing.segments.filter((segment) => segment.part === part);
/** Tung độ của đường thẳng chứa đoạn, tại hoành độ `x`. */
const yAt = ({ x1, y1, x2, y2 }: DrawnSegment, x: number) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
const TOLERANCE = 2;

/** Đo lại vị trí vật, ảnh, tiêu điểm trên hình rồi so với 1/f = 1/d + 1/d′ và k = −d′/d. */
const checkImage: Rule['checkDrawing'] = (drawing, data) => {
  const [lens, object, image] = ['lens', 'object', 'image'].map((part) => only(drawing, part)[0]);
  const foci = only(drawing, 'focus');
  if (!lens || !object || foci.length !== 2) return [{ path: 'lens', message: 'Hình thiếu thấu kính, vật hoặc tiêu điểm.' }];
  const issues: ContractIssue[] = [];
  const scale = (lens.x1 - object.x1) / data.objectDistance;
  const [objectFocus, imageFocus] = foci;
  if (Math.abs(imageFocus.x1 - lens.x1 - scale * data.focalLength) > 1 || Math.abs(lens.x1 - objectFocus.x1 - scale * data.focalLength) > 1) {
    issues.push({ path: 'focus', message: 'Tiêu điểm không nằm đúng tiêu cự so với thang của vật.' });
  }
  const { distance, magnification, virtual, far } = imageOf(data);
  if (distance === undefined || far) {
    return image ? [...issues, { path: 'image', message: 'Ảnh ở ngoài khung thì không được vẽ trong khung.' }] : issues;
  }
  if (!image) return [...issues, { path: 'image', message: 'Hình thiếu ảnh A′B′.' }];
  if (Math.abs(image.x1 - lens.x1 - scale * distance) > 1) {
    issues.push({ path: 'image', message: `Ảnh phải cách thấu kính ${formatNumberVi(distance, 1)}, hình vẽ ở ${formatNumberVi((image.x1 - lens.x1) / scale, 1)}.` });
  }
  const height = (segment: DrawnSegment) => segment.y1 - segment.y2;
  if (Math.abs(height(image) - height(object) * magnification!) > 3 + Math.abs(magnification!) * 2) {
    issues.push({ path: 'image', message: 'Chiều cao ảnh không đúng độ phóng đại k = −d′/d.' });
  }
  const dashed = /<line [^>]*data-part="image"[^>]*stroke-dasharray/.test(drawing.svg);
  if (dashed !== virtual) issues.push({ path: 'image', message: 'Ảnh ảo vẽ nét đứt, ảnh thật vẽ nét liền.' });
  return issues;
};

/** Tia song song trục chính ló ra qua F′; tia qua quang tâm đi thẳng; cả hai (hoặc phần kéo dài) gặp nhau tại B′. */
const checkRays: Rule['checkDrawing'] = (drawing, data) => {
  const [lens, object] = [only(drawing, 'lens')[0], only(drawing, 'object')[0]];
  const parallel = only(drawing, 'ray-parallel');
  const central = only(drawing, 'ray-central');
  if (parallel.length !== 2 || central.length !== 1) return [{ path: 'ray-parallel', message: 'Cần đủ hai tia đặc biệt.' }];
  const [incoming, outgoing] = parallel;
  const [axisY, tipY] = [object.y1, incoming.y1];
  const issues: ContractIssue[] = [];
  if (Math.abs(incoming.y1 - incoming.y2) > 0.1) issues.push({ path: 'ray-parallel', message: 'Tia (1) phải tới song song với trục chính.' });
  const focusX = only(drawing, 'focus')[1].x1;
  if (Math.abs(yAt(outgoing, focusX) - axisY) > TOLERANCE) issues.push({ path: 'ray-parallel', message: 'Tia (1) ló ra phải đi qua F′, hoặc có đường kéo dài qua F′.' });
  if (Math.abs(yAt(central[0], lens.x1) - axisY) > TOLERANCE) issues.push({ path: 'ray-central', message: 'Tia (2) phải đi thẳng qua quang tâm O.' });
  if (Math.abs(central[0].y1 - tipY) > 0.1) issues.push({ path: 'ray-central', message: 'Hai tia phải cùng xuất phát từ B.' });
  const { distance, magnification } = imageOf(data);
  if (distance === undefined) {
    const slope = ({ x1, y1, x2, y2 }: DrawnSegment) => (y2 - y1) / (x2 - x1);
    if (Math.abs(slope(outgoing) - slope(central[0])) > 1e-3) issues.push({ path: 'ray-parallel', message: 'Vật ở tiêu điểm thì hai tia ló song song nhau.' });
    return issues;
  }
  const meetX = lens.x1 + ((lens.x1 - object.x1) * distance) / data.objectDistance;
  const meetY = axisY + (tipY - axisY) * magnification!;
  const slack = TOLERANCE * Math.max(1, Math.abs(magnification!));
  if ([outgoing, central[0]].some((ray) => Math.abs(yAt(ray, meetX) - meetY) > slack)) {
    issues.push({ path: 'image', message: 'Hai tia ló không gặp nhau tại B′.' });
  }
  return issues;
};

export const rayOpticsBenchRules: readonly Rule[] = [
  { id: 'focal-sign', statementVi: 'Tiêu cự dương với thấu kính hội tụ, âm với thấu kính phân kỳ.', check: checkSign },
  { id: 'readable-distance', statementVi: 'Vật, thấu kính và tiêu điểm tách rời nhau trên hình.', check: checkReadable },
  { id: 'thin-lens', statementVi: '1/f = 1/d + 1/d′ và k = −d′/d; ảnh ảo vẽ nét đứt.', checkDrawing: checkImage },
  {
    id: 'principal-rays',
    statementVi: 'Tia song song trục chính ló ra qua tiêu điểm ảnh F′; tia qua quang tâm đi thẳng.',
    checkDrawing: checkRays,
  },
];
