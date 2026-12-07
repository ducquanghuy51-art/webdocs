export type ScalarFnInput =
  | ((x: number) => number)
  | {
      readonly evaluate: (x: number) => number;
      readonly domain?: readonly [number, number] | undefined;
      readonly expr?: string | null | undefined;
      readonly latex?: string | null | undefined;
    };

export type ParametricFnInput =
  | ((t: number) => readonly [number, number])
  | {
      readonly evaluate: (t: number) => readonly [number, number];
      readonly range?: readonly [number, number] | undefined;
      readonly tDomain?: readonly [number, number] | undefined;
    };

export type Point2DInput =
  | readonly [number, number]
  | {readonly x: number; readonly y: number};

export interface IntervalEndpointInput {
  readonly start: number;
  readonly end: number;
  readonly startOpen?: boolean | undefined;
  readonly endOpen?: boolean | undefined;
  readonly leftClosed?: boolean | undefined;
  readonly rightClosed?: boolean | undefined;
}

export interface IntervalSetInput {
  readonly intervals: ReadonlyArray<IntervalEndpointInput>;
  readonly notation?: string | undefined;
  readonly latex?: string | undefined;
}

export interface AsymptotesInput {
  readonly vertical?: readonly number[] | undefined;
  readonly horizontal?: readonly number[] | undefined;
  readonly oblique?: ReadonlyArray<{readonly slope: number; readonly intercept: number}> | undefined;
}

/** Normalize a plain callback or fastcalc Function/Polynomial/Derivative/Fourier entity to `(x) => number`. */
export function normalizeScalarFn(input: ScalarFnInput): (x: number) => number {
  if (typeof input === 'function') {
    return input;
  }
  return (x: number) => input.evaluate(x);
}

/** Extract optional `[min, max]` domain from a fastcalc entity if available. */
export function getScalarFnDomain(input?: ScalarFnInput): readonly [number, number] | undefined {
  if (!input || typeof input === 'function') {
    return undefined;
  }
  return input.domain;
}

/** Normalize a parametric callback or fastcalc ParametricEntity to `(t) => [number, number]`. */
export function normalizeParametricFn(input: ParametricFnInput): (t: number) => [number, number] {
  if (typeof input === 'function') {
    return (t: number) => {
      const [x, y] = input(t);
      return [x, y];
    };
  }
  return (t: number) => {
    const [x, y] = input.evaluate(t);
    return [x, y];
  };
}

/** Extract optional `[tMin, tMax]` range from a fastcalc ParametricEntity if available. */
export function getParametricRange(input?: ParametricFnInput): readonly [number, number] | undefined {
  if (!input || typeof input === 'function') {
    return undefined;
  }
  return input.tDomain ?? input.range;
}

/** Normalize a tuple `[x, y]` or `{x, y}` point object to `[number, number]`. */
export function normalizePoint2D(pt: Point2DInput): [number, number] {
  if (Array.isArray(pt)) {
    return [pt[0], pt[1]];
  }
  const obj = pt as {readonly x: number; readonly y: number};
  return [obj.x, obj.y];
}

/** Extract vertical asymptote x-coordinates from either `number[]` or `AsymptotesResult`. */
export function normalizeVerticalAsymptotes(
  input?: readonly number[] | AsymptotesInput
): number[] | undefined {
  if (!input) {
    return undefined;
  }
  if (Array.isArray(input)) {
    return [...input];
  }
  const obj = input as AsymptotesInput;
  return obj.vertical ? [...obj.vertical] : [];
}
