import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { TOLERANCE, totalsOf } from './model.js';
import type { CollisionTrackData } from './types.js';

type Rule = ScienceRule<CollisionTrackData>;

const issue = (path: string, message: string): readonly ContractIssue[] => [{ path, message }];

const checkMomentum = (data: CollisionTrackData): readonly ContractIssue[] => {
  const { pBefore, pAfter, pScale } = totalsOf(data);
  return Math.abs(pAfter - pBefore) <= TOLERANCE * pScale
    ? []
    : issue('bodies', `Động lượng không bảo toàn: trước va chạm ${formatNumberVi(pBefore, 3)}, sau va chạm ${formatNumberVi(pAfter, 3)}.`);
};

const checkEnergy = (data: CollisionTrackData): readonly ContractIssue[] => {
  // Động lượng đã sai thì chỉ báo một lỗi đó.
  if (checkMomentum(data).length > 0) return [];
  const { kBefore, kAfter } = totalsOf(data);
  const change = `trước va chạm ${formatNumberVi(kBefore, 3)}, sau va chạm ${formatNumberVi(kAfter, 3)}`;
  const slack = TOLERANCE * kBefore;
  if (kAfter > kBefore + slack) return issue('bodies', `Va chạm không thể làm tăng động năng: ${change}.`);
  if (data.elastic === true && kBefore - kAfter > slack) return issue('elastic', `Va chạm đàn hồi phải bảo toàn động năng: ${change}.`);
  if (data.elastic === false && kBefore - kAfter <= slack) return issue('elastic', `Va chạm không đàn hồi phải làm mất động năng: ${change}.`);
  return [];
};

/** Vật trái phải đang đuổi tới vật phải, và sau va chạm không vượt qua nó. */
const checkOrder: Rule['check'] = (data) => {
  if (checkMomentum(data).length > 0 || checkEnergy(data).length > 0) return [];
  const [left, right] = data.bodies;
  if (left.velocityBefore <= right.velocityBefore) return issue('bodies', 'Hai vật không lại gần nhau nên không va chạm: vật bên trái phải có vận tốc đầu lớn hơn.');
  const slack = TOLERANCE * (left.velocityBefore - right.velocityBefore);
  return left.velocityAfter <= right.velocityAfter + slack ? [] : issue('bodies', 'Sau va chạm, vật bên trái không thể đi xuyên qua vật bên phải.');
};

export const collisionTrackRules: readonly Rule[] = [
  { id: 'momentum', statementVi: 'Tổng động lượng trước và sau va chạm bằng nhau.', check: checkMomentum },
  { id: 'energy', statementVi: 'Đàn hồi thì giữ nguyên động năng, không đàn hồi thì mất bớt; không bao giờ tăng.', check: checkEnergy },
  { id: 'order', statementVi: 'Hai vật lại gần nhau rồi va chạm, không đi xuyên qua nhau.', check: checkOrder },
];
