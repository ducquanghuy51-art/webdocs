import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { formatNumberVi, readMeasure } from '../shared/quantity-text.js';
import { HC, PLANCK, isEmission, photonEnergy } from './model.js';
import type { EnergyLevelData } from './types.js';

type Rule = ScienceRule<EnergyLevelData>;

const checkDistinct: Rule['check'] = ({ levels }) =>
  levels.flatMap(({ energyEv }, index) =>
    levels.findIndex((level) => level.energyEv === energyEv) < index
      ? [{ path: `levels[${index}].energyEv`, message: `Trùng năng lượng ${formatNumberVi(energyEv)} eV với mức trước; gộp thành một mức suy biến.` }]
      : [],
  );

/** Tiên đề Bohr về bức xạ và hấp thụ: hf = E cao − E thấp, λ = hc / hf. */
const checkPhoton: Rule['check'] = (data) =>
  (data.transitions ?? []).flatMap((transition, index): ContractIssue[] => {
    const { label } = transition;
    if (!label) return [];
    const energy = photonEnergy(data, transition);
    const path = `transitions[${index}].label`;
    // Năng lượng các mức thường đã làm tròn, nên chấp nhận lệch 1%.
    const differs = (stated: { value: number; rounding: number }, exact: number) =>
      Math.abs(stated.value - exact) > Math.max(stated.rounding, exact * 0.01) * 1.001;
    const stated = readMeasure(label, ['eV']);
    if (stated && differs(stated, energy)) {
      return [{ path, message: `Năng lượng photon bằng hiệu hai mức là ${formatNumberVi(energy, 3)} eV, đang ghi ${formatNumberVi(stated.value, 3)} eV.` }];
    }
    const frequency = readMeasure(label, ['Hz']);
    if (frequency && differs(frequency, energy / PLANCK)) {
      const peta = (hertz: number) => formatNumberVi(hertz / 1e15, 3);
      return [{ path, message: `Tần số f = ΔE/h là ${peta(energy / PLANCK)}·10¹⁵ Hz, đang ghi ${peta(frequency.value)}·10¹⁵ Hz.` }];
    }
    const wavelength = readMeasure(label, ['m']);
    if (wavelength && differs(wavelength, HC / energy)) {
      const nm = (metres: number) => formatNumberVi(metres * 1e9, 1);
      return [{ path, message: `Bước sóng λ = hc/ΔE là ${nm(HC / energy)} nm, đang ghi ${nm(wavelength.value)} nm.` }];
    }
    return [];
  });

/** Độ cao vạch tỉ lệ với năng lượng; không theo tỉ lệ thì hình phải ghi rõ và vẫn giữ đúng thứ tự. */
const checkScale: Rule['checkDrawing'] = ({ segments, boxes }, { levels }) => {
  const drawn = segments.filter(({ part }) => part === 'level');
  if (drawn.length !== levels.length) return [{ path: 'level', message: `Cần ${levels.length} vạch mức, hình có ${drawn.length}.` }];
  const items = levels.map(({ energyEv }, index) => ({ energyEv, y: drawn[index].y1, index })).sort((a, b) => a.energyEv - b.energyEv);
  const [lowest, highest] = [items[0], items[items.length - 1]];
  const free = boxes.some(({ part }) => part === 'scale-note');
  return items.slice(1).flatMap(({ energyEv, y, index }, i): ContractIssue[] => {
    const path = `level[${index}]`;
    if (y >= items[i].y) return [{ path, message: 'Mức năng lượng cao hơn phải nằm phía trên.' }];
    const expected = lowest.y + ((highest.y - lowest.y) * (energyEv - lowest.energyEv)) / (highest.energyEv - lowest.energyEv);
    return !free && Math.abs(expected - y) > 1
      ? [{ path, message: `Vạch lệch ${formatNumberVi(Math.abs(expected - y), 1)}px so với thang năng lượng mà hình không ghi chú.` }]
      : [];
  });
};

const checkArrows: Rule['checkDrawing'] = ({ segments }, data) => {
  const levels = segments.filter(({ part }) => part === 'level');
  const { transitions = [] } = data;
  const arrows = segments.filter(({ part }) => part === 'emission' || part === 'absorption');
  if (arrows.length !== transitions.length) return [{ path: 'emission', message: `Cần ${transitions.length} mũi tên, hình có ${arrows.length}.` }];
  return arrows.flatMap((arrow, index): ContractIssue[] => {
    // Mũi tên phát xạ và hấp thụ được vẽ theo thứ tự của danh sách.
    const { fromIndex, toIndex } = transitions[index];
    const path = `transitions[${index}]`;
    const expected = isEmission(data, transitions[index]) ? 'emission' : 'absorption';
    if (arrow.part !== expected) return [{ path, message: 'Phát xạ đi xuống mức thấp, hấp thụ đi lên mức cao.' }];
    return Math.abs(arrow.y1 - levels[fromIndex].y1) > 1 || Math.abs(arrow.y2 - levels[toIndex].y1) > 5
      ? [{ path, message: 'Mũi tên không nối đúng hai mức của chuyển dời.' }]
      : [];
  });
};

export const energyLevelRules: readonly Rule[] = [
  { id: 'distinct-levels', statementVi: 'Mỗi vạch ứng với một năng lượng khác nhau.', check: checkDistinct },
  {
    id: 'photon-energy',
    statementVi: 'Năng lượng photon bằng hiệu năng lượng hai mức; tần số f = ΔE/h, bước sóng λ = hc/ΔE.',
    check: checkPhoton,
    checkDrawing: checkArrows,
  },
  {
    id: 'level-scale',
    statementVi: 'Khoảng cách giữa các vạch tỉ lệ với hiệu năng lượng, hoặc hình ghi rõ là không theo tỉ lệ.',
    checkDrawing: checkScale,
  },
];
