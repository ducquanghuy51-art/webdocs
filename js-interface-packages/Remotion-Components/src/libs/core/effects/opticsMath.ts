export type CalloutRouting = 'elbow-45' | 'orthogonal' | 'straight';

export type CalloutPlacement =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'left'
  | 'right'
  | 'auto';

export interface ElbowCalloutPathInput {
  anchorX: number;
  anchorY: number;
  labelX: number;
  labelY: number;
  routing?: CalloutRouting;
  cornerRadius?: number;
}

export interface ElbowCalloutPathResult {
  pathD: string;
  elbowPoints: Array<{x: number; y: number}>;
  endX: number;
  endY: number;
  isRightward: boolean;
  textAlign: 'left' | 'right';
}

export function computeElbowCalloutPath({
  anchorX,
  anchorY,
  labelX,
  labelY,
  routing = 'elbow-45',
  cornerRadius = 8,
}: ElbowCalloutPathInput): ElbowCalloutPathResult {
  const dx = labelX - anchorX;
  const dy = labelY - anchorY;
  const isRightward = dx >= 0;
  const sx = isRightward ? 1 : -1;
  const sy = dy >= 0 ? 1 : -1;
  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);

  if (routing === 'straight' || (absDx < 1 && absDy < 1)) {
    const pathD = `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)} L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`;
    return {
      pathD,
      elbowPoints: [
        {x: anchorX, y: anchorY},
        {x: labelX, y: labelY},
      ],
      endX: labelX,
      endY: labelY,
      isRightward,
      textAlign: isRightward ? 'left' : 'right',
    };
  }

  if (routing === 'orthogonal') {
    if (absDy < 2) {
      const pathD = `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)} L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`;
      return {
        pathD,
        elbowPoints: [
          {x: anchorX, y: anchorY},
          {x: labelX, y: labelY},
        ],
        endX: labelX,
        endY: labelY,
        isRightward,
        textAlign: isRightward ? 'left' : 'right',
      };
    }

    const midX = anchorX + dx * 0.45;
    const r = Math.max(
      0,
      Math.min(cornerRadius, absDy * 0.45, Math.abs(midX - anchorX) * 0.8, Math.abs(labelX - midX) * 0.8)
    );

    let pathD: string;
    if (r > 0.5) {
      const p1x = midX - sx * r;
      const p2y = anchorY + sy * r;
      const p3y = labelY - sy * r;
      const p4x = midX + sx * r;
      pathD = [
        `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)}`,
        `L ${p1x.toFixed(2)} ${anchorY.toFixed(2)}`,
        `Q ${midX.toFixed(2)} ${anchorY.toFixed(2)} ${midX.toFixed(2)} ${p2y.toFixed(2)}`,
        `L ${midX.toFixed(2)} ${p3y.toFixed(2)}`,
        `Q ${midX.toFixed(2)} ${labelY.toFixed(2)} ${p4x.toFixed(2)} ${labelY.toFixed(2)}`,
        `L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`,
      ].join(' ');
    } else {
      pathD = [
        `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)}`,
        `L ${midX.toFixed(2)} ${anchorY.toFixed(2)}`,
        `L ${midX.toFixed(2)} ${labelY.toFixed(2)}`,
        `L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`,
      ].join(' ');
    }

    return {
      pathD,
      elbowPoints: [
        {x: anchorX, y: anchorY},
        {x: midX, y: anchorY},
        {x: midX, y: labelY},
        {x: labelX, y: labelY},
      ],
      endX: labelX,
      endY: labelY,
      isRightward,
      textAlign: isRightward ? 'left' : 'right',
    };
  }

  // Default: 'elbow-45' editorial diagonal followed by clean horizontal landing shelf
  const diagReach = Math.min(absDy, absDx * 0.65);
  const kx = anchorX + sx * diagReach;
  const ky = anchorY + sy * diagReach;

  if (absDy < 2 || absDx < 2) {
    const pathD = `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)} L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`;
    return {
      pathD,
      elbowPoints: [
        {x: anchorX, y: anchorY},
        {x: labelX, y: labelY},
      ],
      endX: labelX,
      endY: labelY,
      isRightward,
      textAlign: isRightward ? 'left' : 'right',
    };
  }

  const r = Math.max(0, Math.min(cornerRadius * 0.8, diagReach * 0.35, Math.abs(labelX - kx) * 0.45));
  let pathD: string;
  if (r > 0.5 && Math.abs(ky - labelY) < 0.5) {
    const len = Math.hypot(kx - anchorX, ky - anchorY) || 1;
    const ux = (kx - anchorX) / len;
    const uy = (ky - anchorY) / len;
    const preX = kx - ux * r;
    const preY = ky - uy * r;
    const postX = kx + sx * r;
    pathD = [
      `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)}`,
      `L ${preX.toFixed(2)} ${preY.toFixed(2)}`,
      `Q ${kx.toFixed(2)} ${ky.toFixed(2)} ${postX.toFixed(2)} ${labelY.toFixed(2)}`,
      `L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`,
    ].join(' ');
  } else {
    pathD = [
      `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)}`,
      `L ${kx.toFixed(2)} ${ky.toFixed(2)}`,
      `L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`,
    ].join(' ');
  }

  return {
    pathD,
    elbowPoints: [
      {x: anchorX, y: anchorY},
      {x: kx, y: ky},
      {x: labelX, y: labelY},
    ],
    endX: labelX,
    endY: labelY,
    isRightward,
    textAlign: isRightward ? 'left' : 'right',
  };
}

export interface AutoCalloutLabelPointInput {
  anchorX: number;
  anchorY: number;
  placement?: CalloutPlacement;
  distancePx?: number;
  boundsWidth?: number;
  boundsHeight?: number;
}

export function resolveAutoCalloutLabelPoint({
  anchorX,
  anchorY,
  placement = 'auto',
  distancePx = 92,
  boundsWidth = 1920,
  boundsHeight = 1080,
}: AutoCalloutLabelPointInput): {x: number; y: number; resolvedPlacement: Exclude<CalloutPlacement, 'auto'>} {
  let effective: Exclude<CalloutPlacement, 'auto'>;
  if (placement === 'auto') {
    const rightSpace = boundsWidth - anchorX;
    const topSpace = anchorY;
    const preferRight = rightSpace >= anchorX * 0.85;
    const preferTop = topSpace >= boundsHeight * 0.28;
    if (preferRight && preferTop) {
      effective = 'top-right';
    } else if (!preferRight && preferTop) {
      effective = 'top-left';
    } else if (preferRight) {
      effective = 'bottom-right';
    } else {
      effective = 'bottom-left';
    }
  } else {
    effective = placement;
  }

  const dx = distancePx;
  const dy = Math.round(distancePx * 0.68);

  switch (effective) {
    case 'top-right':
      return {x: anchorX + dx, y: anchorY - dy, resolvedPlacement: effective};
    case 'top-left':
      return {x: anchorX - dx, y: anchorY - dy, resolvedPlacement: effective};
    case 'bottom-right':
      return {x: anchorX + dx, y: anchorY + dy, resolvedPlacement: effective};
    case 'bottom-left':
      return {x: anchorX - dx, y: anchorY + dy, resolvedPlacement: effective};
    case 'right':
      return {x: anchorX + dx, y: anchorY, resolvedPlacement: effective};
    case 'left':
      return {x: anchorX - dx, y: anchorY, resolvedPlacement: effective};
  }
}

export interface VerticalCalloutItemInput {
  id: string;
  y: number;
  side?: 'left' | 'right';
}

export interface VerticalCalloutRelaxOptions {
  minGapPx?: number;
  minY?: number;
  maxY?: number;
}

/**
 * Deterministic 1D vertical de-overlap pass preserving relative top-to-bottom order
 * for callout labels grouped by side ('left' | 'right').
 */
export function relaxVerticalCalloutPositions<T extends VerticalCalloutItemInput>(
  items: T[],
  options: VerticalCalloutRelaxOptions = {}
): Array<T & {relaxedY: number}> {
  const {
    minGapPx = 44,
    minY = -Infinity,
    maxY = Infinity,
  } = options;
  const safeGap = Math.max(0, minGapPx);
  const resolvedMap = new Map<string, number>();

  const sides: Array<'left' | 'right'> = ['left', 'right'];
  for (const side of sides) {
    const group = items
      .filter((item) => (item.side ?? 'right') === side)
      .map((item, idx) => ({item, idx}))
      .sort((a, b) => a.item.y - b.item.y || a.idx - b.idx);

    if (group.length === 0) {
      continue;
    }

    const ys = group.map(({item}) => Math.max(minY, Math.min(maxY, item.y)));

    // Forward pass: push overlapping lower labels downward
    for (let i = 1; i < ys.length; i++) {
      if (ys[i] - ys[i - 1] < safeGap) {
        ys[i] = ys[i - 1] + safeGap;
      }
    }

    // Backward pass: clamp to maxY and pull upward if overflowing bottom bound
    if (Number.isFinite(maxY) && ys[ys.length - 1] > maxY) {
      ys[ys.length - 1] = maxY;
      for (let i = ys.length - 2; i >= 0; i--) {
        if (ys[i + 1] - ys[i] < safeGap) {
          ys[i] = ys[i + 1] - safeGap;
        }
      }
      if (Number.isFinite(minY) && ys[0] < minY) {
        ys[0] = minY;
        for (let i = 1; i < ys.length; i++) {
          ys[i] = Math.min(maxY, Math.max(ys[i], ys[i - 1] + safeGap));
        }
      }
    }

    group.forEach(({item}, i) => {
      resolvedMap.set(item.id, ys[i]);
    });
  }

  return items.map((item) => ({
    ...item,
    relaxedY: resolvedMap.get(item.id) ?? item.y,
  }));
}

export interface ParallaxLayerTransformInput {
  z: number;
  perspectivePx?: number;
  cameraOffsetX?: number;
  cameraOffsetY?: number;
  preserveSize?: boolean;
}

export interface ParallaxLayerTransformResult {
  scale: number;
  parallaxGain: number;
  translateX: number;
  translateY: number;
}

export function computeParallaxLayerTransform({
  z,
  perspectivePx = 1200,
  cameraOffsetX = 0,
  cameraOffsetY = 0,
  preserveSize = true,
}: ParallaxLayerTransformInput): ParallaxLayerTransformResult {
  const safeF = Math.max(100, perspectivePx);
  const clampedZ = Math.min(z, safeF * 0.75);
  const gain = safeF / (safeF - clampedZ);
  return {
    scale: preserveSize ? 1 : gain,
    parallaxGain: gain,
    translateX: cameraOffsetX * gain,
    translateY: cameraOffsetY * gain,
  };
}

export function computeDofBlurPx(
  z: number,
  focusZ = 0,
  dofScale = 450,
  deadzone = 0.25,
  maxBlurPx = 8
): number {
  const delta = Math.abs(z - focusZ) / Math.max(1, dofScale);
  return Math.min(maxBlurPx, maxBlurPx * Math.max(0, delta - deadzone));
}

export interface FresnelSheenResult {
  sheenX: number;
  sheenY: number;
  specularIntensity: number;
  fresnelRim: number;
}

export function computeFresnelSheenParams(
  rotateXDeg: number,
  rotateYDeg: number,
  shininess = 18
): FresnelSheenResult {
  const rx = (rotateXDeg * Math.PI) / 180;
  const ry = (rotateYDeg * Math.PI) / 180;
  const nx = -Math.sin(ry);
  const ny = Math.sin(rx);
  const nz = Math.cos(rx) * Math.cos(ry);
  const nLen = Math.hypot(nx, ny, nz) || 1;
  const unx = nx / nLen;
  const uny = ny / nLen;
  const unz = nz / nLen;

  // Normalized Blinn-Phong half-way vector for L=(-0.52,-0.52,0.68), V=(0,0,1)
  const hx = -0.52;
  const hy = -0.52;
  const hz = 1.68;
  const hLen = Math.hypot(hx, hy, hz) || 1;
  const nDotH = Math.max(0, (unx * hx + uny * hy + unz * hz) / hLen);
  const nDotV = Math.max(0, unz);

  const f0 = 0.08;
  const fresnelRim = f0 + (1 - f0) * Math.pow(1 - nDotV, 3);

  return {
    sheenX: Math.max(5, Math.min(95, 50 - rotateYDeg * 3.2 - 8.3)),
    sheenY: Math.max(5, Math.min(95, 50 + rotateXDeg * 3.2 - 8.3)),
    specularIntensity: Math.pow(nDotH, shininess),
    fresnelRim,
  };
}

export interface CameraViewportTransformInput {
  canvasWidth: number;
  canvasHeight: number;
  focusX: number;
  focusY: number;
  zoom: number;
  rotationDeg?: number;
  shakeX?: number;
  shakeY?: number;
}

export function computeCameraViewportTransform({
  canvasWidth,
  canvasHeight,
  focusX,
  focusY,
  zoom,
  rotationDeg = 0,
  shakeX = 0,
  shakeY = 0,
}: CameraViewportTransformInput): string {
  const cx = canvasWidth / 2 + shakeX;
  const cy = canvasHeight / 2 + shakeY;
  const safeZoom = Math.max(0.1, zoom);
  return `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) scale(${safeZoom.toFixed(4)}) rotate(${rotationDeg.toFixed(3)}deg) translate3d(${(-focusX).toFixed(2)}px, ${(-focusY).toFixed(2)}px, 0)`;
}

export interface CameraShakeSampleInput {
  elapsedSec: number;
  durationSec: number;
  amplitudePx: number;
  direction?: [number, number];
  frequencyHz?: number;
  dampingLambda?: number;
  phaseX?: number;
  phaseY?: number;
}

export function evaluateCameraShake({
  elapsedSec,
  durationSec,
  amplitudePx,
  direction,
  frequencyHz = 18,
  dampingLambda = 5.2,
  phaseX = 0.4,
  phaseY = 1.9,
}: CameraShakeSampleInput): {x: number; y: number} {
  if (
    elapsedSec < 0 ||
    durationSec <= 0 ||
    elapsedSec >= durationSec ||
    amplitudePx <= 0
  ) {
    return {x: 0, y: 0};
  }

  const ratio = elapsedSec / durationSec;
  const envelope = amplitudePx * Math.exp(-dampingLambda * ratio) * (1 - ratio);
  const wx = 2 * Math.PI * frequencyHz * elapsedSec + phaseX;
  const wy = 2 * Math.PI * (frequencyHz * 1.37) * elapsedSec + phaseY;

  if (direction) {
    const [dx, dy] = direction;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const osc = Math.sin(wx);
    return {
      x: envelope * osc * ux,
      y: envelope * osc * uy,
    };
  }

  return {
    x: envelope * Math.sin(wx),
    y: envelope * Math.sin(wy),
  };
}
