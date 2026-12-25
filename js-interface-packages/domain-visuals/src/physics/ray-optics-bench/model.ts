import type { RayOpticsBenchData } from './types.js';

/** Tỉ số d/|f| mà hình còn đọc được: ngoài khoảng này vật hoặc tiêu điểm dính vào thấu kính. */
export const DISTANCE_RATIO = { min: 0.15, max: 10 } as const;
/** Ảnh xa hơn chừng này lần max(d, |f|) thì để ngoài khung. */
const FAR_IMAGE = 4;

export interface ThinLensImage {
  /** Vị trí ảnh d′ theo 1/f = 1/d + 1/d′; âm khi ảnh ảo, `undefined` khi ảnh ở vô cực. */
  readonly distance?: number;
  /** Độ phóng đại k = −d′/d. */
  readonly magnification?: number;
  readonly virtual: boolean;
  /** Ảnh hữu hạn nhưng quá xa để vẽ cùng thang với vật. */
  readonly far: boolean;
}

export function imageOf({ focalLength: f, objectDistance: d }: RayOpticsBenchData): ThinLensImage {
  if (Math.abs(d - f) < 1e-9 * Math.abs(f)) return { virtual: false, far: false };
  const distance = (d * f) / (d - f);
  return {
    distance,
    magnification: -distance / d,
    virtual: distance < 0,
    far: Math.abs(distance) > FAR_IMAGE * Math.max(d, Math.abs(f)),
  };
}
