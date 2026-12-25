import { formatNumber } from '../shared/number.js';
import { resolveTitration } from './model.js';
import type { TitrationBenchData, TitrationKind } from './types.js';

const KIND_VI: Readonly<Record<TitrationKind, string>> = {
  'strong-acid-strong-base': 'acid mạnh bằng base mạnh',
  'weak-acid-strong-base': 'acid yếu bằng base mạnh',
  'strong-base-strong-acid': 'base mạnh bằng acid mạnh',
  'weak-base-strong-acid': 'base yếu bằng acid mạnh',
};

export function describeTitrationBench(data: TitrationBenchData): string {
  const { phAt, volumes, maxVolumeMl, equivalencePoint } = resolveTitration(data);
  const [start, end] = [phAt(volumes[0]), phAt(maxVolumeMl)];
  return [
    `Đường chuẩn độ${data.setup ? ` ${KIND_VI[data.setup.kind]}` : ''}: pH ${end >= start ? 'tăng' : 'giảm'} từ ${formatNumber(start)} đến ${formatNumber(end)} khi thêm ${formatNumber(maxVolumeMl)} mL dung dịch chuẩn.`,
    ...(equivalencePoint
      ? [`Điểm tương đương ở V = ${formatNumber(equivalencePoint.volumeMl)} mL, pH = ${formatNumber(equivalencePoint.ph)}, giữa bước nhảy pH.`]
      : []),
  ].join(' ');
}
