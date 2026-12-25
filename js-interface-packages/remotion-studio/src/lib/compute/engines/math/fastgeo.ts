import type {GeoBoundableInput} from '@lib/math';
import type {Point2D} from 'fastgeo/types';

// ============================================================================
// 1. Data Adapters (fromFastGeo*)
// ============================================================================

/**
 * Convert a dictionary or array of `fastgeo` points into `GeoBoundableInput[]`
 * for `GeometryCanvas` (`entities` prop / `computeGeoDomains`).
 */
export function fromFastGeoPoints(
  points: Record<string, Point2D> | ReadonlyArray<Point2D>,
): GeoBoundableInput[] {
  return Array.isArray(points) ? [...points] : Object.values(points);
}
