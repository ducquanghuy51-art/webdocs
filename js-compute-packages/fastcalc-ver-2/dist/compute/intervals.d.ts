import type { CreateIntervalSetOptions, IntervalOpKind, IntervalSetEntity, IntervalSetInput, RealInterval, RealIntervalInput } from '../types/index.js';
export declare function normalizeIntervals(raw: readonly RealIntervalInput[], operation: string): readonly RealInterval[];
export declare function complementIntervals(intervals: readonly RealInterval[]): readonly RealInterval[];
export declare function intersectIntervals(a: readonly RealInterval[], b: readonly RealInterval[]): readonly RealInterval[];
export declare function subtractIntervals(a: readonly RealInterval[], b: readonly RealInterval[]): readonly RealInterval[];
export declare function buildIntervalEntity(intervals: readonly RealInterval[], options?: CreateIntervalSetOptions, operation?: string): IntervalSetEntity;
/** Create a canonical, normalized real-number interval set (supports union/set-diff notation). */
export declare function createIntervalSet(input: string | readonly RealIntervalInput[], options?: CreateIntervalSetOptions): IntervalSetEntity;
/** Perform set operations (union, intersection, difference, symmetricDifference, complement) on interval sets. */
export declare function computeIntervalOp(a: IntervalSetInput, op: IntervalOpKind, b?: IntervalSetInput, options?: CreateIntervalSetOptions): IntervalSetEntity;
