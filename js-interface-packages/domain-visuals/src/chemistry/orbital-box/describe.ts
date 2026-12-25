import { ELEMENT_SYMBOLS, chargeText } from '../shared/elements.js';
import { countElectrons, countUnpaired } from './electrons.js';
import type { OrbitalBoxData } from './types.js';

export function describeOrbitalBox({ orbitals, core, atomicNumber, charge = 0 }: OrbitalBoxData): string {
  const species = atomicNumber ? ` của ${ELEMENT_SYMBOLS[atomicNumber - 1]}${chargeText(charge)}` : '';
  const config = [...(core ? [`[${core}]`] : []), ...orbitals.map((item) => `${item.subshell}${countElectrons(item)}`)].join(' ');
  const unpaired = orbitals.reduce((sum, item) => sum + countUnpaired(item), 0);
  return `Cấu hình electron theo ô lượng tử${species}: ${config}. ${unpaired > 0 ? `Có ${unpaired} electron độc thân.` : 'Mọi electron đều ghép đôi.'}`;
}
