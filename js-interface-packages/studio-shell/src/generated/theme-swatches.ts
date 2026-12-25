/** Sinh bởi scripts/sync-sources.mjs. Không sửa tay; sửa ở nguồn rồi chạy `npm run sync`. */
export const THEME_SWATCHES = [
  {
    id: 'editorial',
    label: 'Editorial',
    tone: 'Light',
    swatchHex: '#8a2a1f',
    backgroundHex: '#f7f2e6',
    cardHex: '#f2ead8',
    inkHex: '#2a231a',
    texture: 'paper'
  },
  {
    id: 'modern',
    label: 'Modern',
    tone: 'Dark',
    swatchHex: '#38bdf8',
    backgroundHex: '#09090b',
    cardHex: '#1e1e24',
    inkHex: '#f4f4f5',
    texture: 'none'
  },
  {
    id: 'blueprint',
    label: 'Blueprint',
    tone: 'Dark',
    swatchHex: '#38bdf8',
    backgroundHex: '#0a1628',
    cardHex: '#172e52',
    inkHex: '#f8fafc',
    texture: 'grid'
  },
  {
    id: 'chalkboard',
    label: 'Chalkboard',
    tone: 'Dark',
    swatchHex: '#facc15',
    backgroundHex: '#14261c',
    cardHex: '#234231',
    inkHex: '#f7f4e9',
    texture: 'chalk'
  }
] as const;
