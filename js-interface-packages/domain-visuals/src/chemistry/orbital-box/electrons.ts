import type { OrbitalBoxItem } from './types.js';

export const countElectrons = ({ boxes }: OrbitalBoxItem): number =>
  boxes.reduce((sum, box) => sum + (box === 'both' ? 2 : box === 'empty' ? 0 : 1), 0);

export const countUnpaired = ({ boxes }: OrbitalBoxItem): number =>
  boxes.filter((box) => box === 'up' || box === 'down').length;
