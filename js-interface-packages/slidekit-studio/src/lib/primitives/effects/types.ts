export interface SpotlightRegion {
  id: string;
  /** Left edge percentage in [0, 100]. */
  x: number;
  /** Top edge percentage in [0, 100]. */
  y: number;
  /** Width percentage in [4, 100]. */
  width: number;
  /** Height percentage in [4, 100]. */
  height: number;
  label: string;
  detail?: string;
  labelSide?: 'top' | 'bottom' | 'left' | 'right';
}
