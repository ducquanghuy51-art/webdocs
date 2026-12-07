import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import { kahanSum } from '../internal/math/index.js';
import { compileExpression, evaluateAst, parseExpression } from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, checkAborted, enforceLimit, rejectUnknownKeys, validateFinite, validateRange, } from '../internal/validation/index.js';
import { trySymbolicDerivativeAst } from './calculus-analysis.js';
const EPS = 1e-10;
const MAX_GRID_CELLS = 160_000;
const MAX_SIMPSON_STEPS = 100_000;
function cleanZero(v) {
    if (!Number.isFinite(v))
        return v;
    return Math.abs(v) < 1e-12 ? 0 : v;
}
export function buildConicLineEquation(aRaw, bRaw, cRaw) {
    // Normalize sign so first non-zero coeff among (a, b) is positive
    let a = cleanZero(aRaw);
    let b = cleanZero(bRaw);
    let c = cleanZero(cRaw);
    const scale = Math.hypot(a, b);
    if (scale > 1e-14) {
        // Prefer nice exact scaling if a or b is clean
        const flip = a < -1e-12 || (Math.abs(a) < 1e-12 && b < -1e-12) ? -1 : 1;
        a *= flip;
        b *= flip;
        c *= flip;
    }
    const isVertical = Math.abs(b) < 1e-11 && Math.abs(a) >= 1e-11;
    const isHorizontal = Math.abs(a) < 1e-11 && Math.abs(b) >= 1e-11;
    const slope = isVertical ? null : cleanZero(-a / b);
    const intercept = isVertical ? null : cleanZero(-c / b);
    let equation;
    let latex;
    if (isVertical) {
        const x0 = cleanZero(-c / a);
        const xStr = String(Number(x0.toFixed(6)));
        equation = `x = ${xStr}`;
        latex = `x = ${xStr}`;
    }
    else if (isHorizontal) {
        const y0 = cleanZero(-c / b);
        const yStr = String(Number(y0.toFixed(6)));
        equation = `y = ${yStr}`;
        latex = `y = ${yStr}`;
    }
    else {
        const parts = [];
        const latexParts = [];
        const pushCoeff = (coeff, sym) => {
            if (Math.abs(coeff) < 1e-10)
                return;
            const mag = Number(Math.abs(coeff).toFixed(6));
            const magStr = sym && Math.abs(mag - 1) < 1e-9 ? '' : `${mag}`;
            if (parts.length === 0) {
                const sign = coeff < 0 ? '-' : '';
                parts.push(`${sign}${magStr}${magStr && sym ? '*' : ''}${sym}`);
                latexParts.push(`${sign}${magStr}${sym}`);
            }
            else {
                const sign = coeff < 0 ? ' - ' : ' + ';
                parts.push(`${sign}${magStr}${magStr && sym ? '*' : ''}${sym}`);
                latexParts.push(`${sign}${magStr}${sym}`);
            }
        };
        pushCoeff(a, 'x');
        pushCoeff(b, 'y');
        pushCoeff(c, '');
        equation = parts.length > 0 ? `${parts.join('')} = 0` : '0 = 0';
        latex = latexParts.length > 0 ? `${latexParts.join('')} = 0` : '0 = 0';
    }
    return deepFreeze({
        a,
        b,
        c,
        slope,
        intercept,
        isVertical,
        isHorizontal,
        equation,
        latex,
    });
}
function rotatePoint(u, v, cx, cy, cosT, sinT) {
    return [
        cleanZero(cx + u * cosT - v * sinT),
        cleanZero(cy + u * sinT + v * cosT),
    ];
}
function rotateLine(
// Line in shifted rotated frame: lu*(u - u0) + lv*(v - v0) + lc = 0
lu, lv, lc, u0, v0, cosT, sinT) {
    // u = x*cosT + y*sinT, v = -x*sinT + y*cosT
    const a = lu * cosT - lv * sinT;
    const b = lu * sinT + lv * cosT;
    const c = lc - lu * u0 - lv * v0;
    return buildConicLineEquation(a, b, c);
}
function solveQuadraticReal(a, b, c) {
    if (Math.abs(a) < 1e-12) {
        if (Math.abs(b) < 1e-12)
            return [];
        return [-c / b];
    }
    const disc = b * b - 4 * a * c;
    if (disc < -1e-9)
        return [];
    if (Math.abs(disc) <= 1e-9)
        return [-b / (2 * a)];
    const sq = Math.sqrt(disc);
    return [(-b - sq) / (2 * a), (-b + sq) / (2 * a)];
}
function solveConicTangents(conic, options) {
    const { A, B, C, D, E, F } = conic.coeffs;
    const tangents = [];
    if (options.tangentAt !== undefined) {
        const pt = options.tangentAt;
        if (!Array.isArray(pt) || pt.length !== 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeConic', 'tangentAt must be a [x, y] tuple.');
        }
        const x0 = validateFinite(pt[0], 'computeConic', 'tangentAt[0]');
        const y0 = validateFinite(pt[1], 'computeConic', 'tangentAt[1]');
        const fx = 2 * A * x0 + B * y0 + D;
        const fy = B * x0 + 2 * C * y0 + E;
        const fVal = conic.evaluate(x0, y0);
        const tol = 1e-3 * Math.max(1, Math.hypot(fx, fy));
        if (Math.abs(fVal) > tol) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeConic', `Point (${x0}, ${y0}) does not lie on the conic (F = ${fVal}).`);
        }
        if (Math.hypot(fx, fy) > 1e-12) {
            tangents.push(buildConicLineEquation(fx, fy, -(fx * x0 + fy * y0)));
        }
    }
    if (options.tangentSlope !== undefined) {
        const m = validateFinite(options.tangentSlope, 'computeConic', 'tangentSlope');
        // Substitute y = m*x + k into A x^2 + B x y + C y^2 + D x + E y + F = 0
        // Q2*x^2 + (p1*k + p0)*x + (C*k^2 + E*k + F) = 0
        const Q2 = A + B * m + C * m * m;
        const p1 = B + 2 * C * m;
        const p0 = D + E * m;
        if (Math.abs(Q2) < 1e-11) {
            // Linear in x => needs coeff of x = 0 and const = 0
            if (Math.abs(p1) > 1e-11) {
                const k = -p0 / p1;
                if (Math.abs(C * k * k + E * k + F) < 1e-6) {
                    tangents.push(buildConicLineEquation(m, -1, k));
                }
            }
        }
        else {
            // Discriminant (p1*k + p0)^2 - 4*Q2*(C*k^2 + E*k + F) = 0
            const qa = p1 * p1 - 4 * Q2 * C;
            const qb = 2 * p1 * p0 - 4 * Q2 * E;
            const qc = p0 * p0 - 4 * Q2 * F;
            const ks = solveQuadraticReal(qa, qb, qc);
            const uniqueKs = [];
            for (const k of ks) {
                if (uniqueKs.every((u) => Math.abs(u - k) > 1e-7))
                    uniqueKs.push(k);
            }
            for (const k of uniqueKs) {
                tangents.push(buildConicLineEquation(m, -1, k));
            }
        }
    }
    if (options.tangentThrough !== undefined) {
        const pt = options.tangentThrough;
        if (!Array.isArray(pt) || pt.length !== 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeConic', 'tangentThrough must be a [x, y] tuple.');
        }
        const px = validateFinite(pt[0], 'computeConic', 'tangentThrough[0]');
        const py = validateFinite(pt[1], 'computeConic', 'tangentThrough[1]');
        const fAtP = conic.evaluate(px, py);
        if (Math.abs(fAtP) < 1e-7) {
            const fx = 2 * A * px + B * py + D;
            const fy = B * px + 2 * C * py + E;
            if (Math.hypot(fx, fy) > 1e-12) {
                tangents.push(buildConicLineEquation(fx, fy, -(fx * px + fy * py)));
            }
        }
        else {
            // Polar line: Lx * x + Ly * y + Lc = 0
            const Lx = A * px + 0.5 * B * py + 0.5 * D;
            const Ly = 0.5 * B * px + C * py + 0.5 * E;
            const Lc = 0.5 * D * px + 0.5 * E * py + F;
            const contactPts = [];
            if (Math.abs(Ly) >= Math.abs(Lx) && Math.abs(Ly) > 1e-12) {
                // y = s*x + t
                const s = -Lx / Ly;
                const t = -Lc / Ly;
                const qa = A + B * s + C * s * s;
                const qb = B * t + 2 * C * s * t + D + E * s;
                const qc = C * t * t + E * t + F;
                for (const x of solveQuadraticReal(qa, qb, qc)) {
                    contactPts.push([x, s * x + t]);
                }
            }
            else if (Math.abs(Lx) > 1e-12) {
                // x = s*y + t
                const s = -Ly / Lx;
                const t = -Lc / Lx;
                const qa = A * s * s + B * s + C;
                const qb = 2 * A * s * t + B * t + D * s + E;
                const qc = A * t * t + D * t + F;
                for (const y of solveQuadraticReal(qa, qb, qc)) {
                    contactPts.push([s * y + t, y]);
                }
            }
            for (const [tx, ty] of contactPts) {
                // Line through (px, py) and (tx, ty)
                const dx = tx - px;
                const dy = ty - py;
                if (Math.hypot(dx, dy) > 1e-10) {
                    // dy*(x - px) - dx*(y - py) = 0
                    tangents.push(buildConicLineEquation(dy, -dx, dx * py - dy * px));
                }
            }
        }
    }
    return tangents;
}
export function analyzeConicFull(conic, options = {}) {
    if (!conic || conic.kind !== 'conic') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, 'computeConic', 'Expected a ConicEntity.');
    }
    assertPlainObject(options, 'computeConic');
    rejectUnknownKeys(options, ['tangentAt', 'tangentSlope', 'tangentThrough', 'bounds', 'samples'], 'computeConic');
    const { A, B, C, D, E, F } = conic.coeffs;
    const discriminant = cleanZero(B * B - 4 * A * C);
    const tangents = solveConicTangents(conic, options);
    // Fast path when conic was explicitly constructed as circle/ellipse/hyperbola/parabola without rotation
    const hasRotation = Math.abs(B) > 1e-11 ||
        conic.conicType === 'general' ||
        (conic.rotation !== undefined && Math.abs(conic.rotation) > 1e-11);
    if (!hasRotation && conic.conicType === 'circle') {
        const [cx, cy] = conic.center ?? [0, 0];
        const r = conic.radius ?? Math.sqrt(Math.max(0, (D * D + E * E) / (4 * A * A) - F / A));
        const foci = [[cx, cy]];
        const vertices = [
            [cx + r, cy],
            [cx - r, cy],
            [cx, cy + r],
            [cx, cy - r],
        ];
        const rSq = Number((r * r).toFixed(6));
        const cxPart = cx === 0 ? 'x^2' : `(x ${cx > 0 ? '-' : '+'} ${Math.abs(cx)})^2`;
        const cyPart = cy === 0 ? 'y^2' : `(y ${cy > 0 ? '-' : '+'} ${Math.abs(cy)})^2`;
        return deepFreeze({
            conicType: 'circle',
            discriminant,
            center: [cx, cy],
            eccentricity: 0,
            foci,
            vertices,
            rotationAngleRad: 0,
            rotationAngleDeg: 0,
            semiMajor: r,
            semiMinor: r,
            focalHalfDistance: 0,
            parameter: null,
            latusRectum: 2 * r,
            isDegenerate: false,
            canonicalEquation: `${cxPart} + ${cyPart} = ${rSq}`,
            canonicalLatex: `${cxPart} + ${cyPart} = ${rSq}`,
            directrices: [],
            asymptotes: [],
            tangents,
        });
    }
    if (!hasRotation && conic.conicType === 'ellipse') {
        const [cx, cy] = conic.center ?? [0, 0];
        const a = conic.a ?? 2;
        const b = conic.b ?? 1;
        const major = Math.max(a, b);
        const minor = Math.min(a, b);
        const c = Math.sqrt(Math.max(0, major * major - minor * minor));
        const eccentricity = c / major;
        const foci = [];
        const vertices = [];
        const directrices = [];
        if (a >= b) {
            foci.push([cx - c, cy], [cx + c, cy]);
            vertices.push([cx - a, cy], [cx + a, cy], [cx, cy - b], [cx, cy + b]);
            if (c > EPS) {
                const dOff = (a * a) / c;
                directrices.push(buildConicLineEquation(1, 0, -(cx - dOff)), buildConicLineEquation(1, 0, -(cx + dOff)));
            }
        }
        else {
            foci.push([cx, cy - c], [cx, cy + c]);
            vertices.push([cx, cy - b], [cx, cy + b], [cx - a, cy], [cx + a, cy]);
            if (c > EPS) {
                const dOff = (b * b) / c;
                directrices.push(buildConicLineEquation(0, 1, -(cy - dOff)), buildConicLineEquation(0, 1, -(cy + dOff)));
            }
        }
        const xP = cx === 0 ? 'x^2' : `(x ${cx > 0 ? '-' : '+'} ${Math.abs(cx)})^2`;
        const yP = cy === 0 ? 'y^2' : `(y ${cy > 0 ? '-' : '+'} ${Math.abs(cy)})^2`;
        return deepFreeze({
            conicType: 'ellipse',
            discriminant,
            center: [cx, cy],
            eccentricity,
            foci,
            vertices,
            rotationAngleRad: 0,
            rotationAngleDeg: 0,
            semiMajor: major,
            semiMinor: minor,
            focalHalfDistance: c,
            parameter: null,
            latusRectum: (2 * minor * minor) / major,
            isDegenerate: false,
            canonicalEquation: `${xP}/${Number((a * a).toFixed(6))} + ${yP}/${Number((b * b).toFixed(6))} = 1`,
            canonicalLatex: `\\frac{${xP}}{${Number((a * a).toFixed(6))}} + \\frac{${yP}}{${Number((b * b).toFixed(6))}} = 1`,
            directrices,
            asymptotes: [],
            tangents,
        });
    }
    if (!hasRotation && conic.conicType === 'hyperbola') {
        const [cx, cy] = conic.center ?? [0, 0];
        const a = conic.a ?? 1;
        const b = conic.b ?? 1;
        const c = Math.hypot(a, b);
        const eccentricity = c / a;
        const foci = [[cx - c, cy], [cx + c, cy]];
        const vertices = [[cx - a, cy], [cx + a, cy]];
        const dOff = (a * a) / c;
        const directrices = [
            buildConicLineEquation(1, 0, -(cx - dOff)),
            buildConicLineEquation(1, 0, -(cx + dOff)),
        ];
        // (x-cx)/a +- (y-cy)/b = 0 => b(x-cx) +- a(y-cy) = 0
        const asymptotes = [
            buildConicLineEquation(b, -a, -b * cx + a * cy),
            buildConicLineEquation(b, a, -b * cx - a * cy),
        ];
        const xP = cx === 0 ? 'x^2' : `(x ${cx > 0 ? '-' : '+'} ${Math.abs(cx)})^2`;
        const yP = cy === 0 ? 'y^2' : `(y ${cy > 0 ? '-' : '+'} ${Math.abs(cy)})^2`;
        return deepFreeze({
            conicType: 'hyperbola',
            discriminant,
            center: [cx, cy],
            eccentricity,
            foci,
            vertices,
            rotationAngleRad: 0,
            rotationAngleDeg: 0,
            semiMajor: a,
            semiMinor: b,
            focalHalfDistance: c,
            parameter: null,
            latusRectum: (2 * b * b) / a,
            isDegenerate: false,
            canonicalEquation: `${xP}/${Number((a * a).toFixed(6))} - ${yP}/${Number((b * b).toFixed(6))} = 1`,
            canonicalLatex: `\\frac{${xP}}{${Number((a * a).toFixed(6))}} - \\frac{${yP}}{${Number((b * b).toFixed(6))}} = 1`,
            directrices,
            asymptotes,
            tangents,
        });
    }
    if (!hasRotation && conic.conicType === 'parabola' && conic.orientation !== 'horizontal') {
        const [cx, cy] = conic.center ?? [0, 0];
        const p = conic.p ?? 1;
        const xP = cx === 0 ? 'x^2' : `(x ${cx > 0 ? '-' : '+'} ${Math.abs(cx)})^2`;
        const yP = cy === 0 ? 'y' : `(y ${cy > 0 ? '-' : '+'} ${Math.abs(cy)})`;
        return deepFreeze({
            conicType: 'parabola',
            discriminant,
            center: [cx, cy],
            eccentricity: 1,
            foci: [[cx, cy + p]],
            vertices: [[cx, cy]],
            rotationAngleRad: 0,
            rotationAngleDeg: 0,
            semiMajor: null,
            semiMinor: null,
            focalHalfDistance: Math.abs(p),
            parameter: p,
            latusRectum: 4 * Math.abs(p),
            isDegenerate: false,
            canonicalEquation: `${xP} = ${Number((4 * p).toFixed(6))}*${yP}`,
            canonicalLatex: `${xP} = ${Number((4 * p).toFixed(6))}${yP}`,
            directrices: [buildConicLineEquation(0, 1, -(cy - p))],
            asymptotes: [],
            tangents,
        });
    }
    // General algebraic quadratic reduction (supports B != 0 axis rotation & classification)
    const theta = Math.abs(B) < 1e-12
        ? 0
        : Math.abs(A - C) < 1e-12
            ? (B > 0 ? Math.PI / 4 : -Math.PI / 4)
            : 0.5 * Math.atan2(B, A - C);
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const Ap = cleanZero(A * cosT * cosT + B * sinT * cosT + C * sinT * sinT);
    const Cp = cleanZero(A * sinT * sinT - B * sinT * cosT + C * cosT * cosT);
    const Dp = cleanZero(D * cosT + E * sinT);
    const Ep = cleanZero(-D * sinT + E * cosT);
    const Fp = cleanZero(F);
    const rotDeg = cleanZero((theta * 180) / Math.PI);
    // Degenerate linear (A=B=C=0)
    if (Math.abs(Ap) < EPS && Math.abs(Cp) < EPS) {
        return deepFreeze({
            conicType: 'degenerate-line',
            discriminant,
            center: [0, 0],
            eccentricity: null,
            foci: [],
            vertices: [],
            rotationAngleRad: cleanZero(theta),
            rotationAngleDeg: rotDeg,
            semiMajor: null,
            semiMinor: null,
            focalHalfDistance: null,
            parameter: null,
            latusRectum: null,
            isDegenerate: true,
            canonicalEquation: buildConicLineEquation(D, E, F).equation,
            canonicalLatex: buildConicLineEquation(D, E, F).latex,
            directrices: [],
            asymptotes: [],
            tangents,
        });
    }
    // Central conic (Ap != 0 and Cp != 0)
    if (Math.abs(Ap) >= EPS && Math.abs(Cp) >= EPS) {
        const u0 = -Dp / (2 * Ap);
        const v0 = -Ep / (2 * Cp);
        const center = rotatePoint(u0, v0, 0, 0, cosT, sinT);
        const K = cleanZero(Ap * u0 * u0 + Cp * v0 * v0 - Fp);
        if (Ap * Cp > 0) {
            // Elliptic / Circular type
            if (Math.abs(K) < 1e-10) {
                return deepFreeze({
                    conicType: 'degenerate-point',
                    discriminant,
                    center,
                    eccentricity: 0,
                    foci: [center],
                    vertices: [center],
                    rotationAngleRad: cleanZero(theta),
                    rotationAngleDeg: rotDeg,
                    semiMajor: 0,
                    semiMinor: 0,
                    focalHalfDistance: 0,
                    parameter: null,
                    latusRectum: 0,
                    isDegenerate: true,
                    canonicalEquation: `u'^2 + v'^2 = 0`,
                    canonicalLatex: `u'^2 + v'^2 = 0`,
                    directrices: [],
                    asymptotes: [],
                    tangents,
                });
            }
            if (K / Ap < 0) {
                return deepFreeze({
                    conicType: 'empty',
                    discriminant,
                    center,
                    eccentricity: null,
                    foci: [],
                    vertices: [],
                    rotationAngleRad: cleanZero(theta),
                    rotationAngleDeg: rotDeg,
                    semiMajor: null,
                    semiMinor: null,
                    focalHalfDistance: null,
                    parameter: null,
                    latusRectum: null,
                    isDegenerate: true,
                    canonicalEquation: '∅',
                    canonicalLatex: '\\emptyset',
                    directrices: [],
                    asymptotes: [],
                    tangents,
                });
            }
            const ru = Math.sqrt(K / Ap);
            const rv = Math.sqrt(K / Cp);
            const isCircle = Math.abs(ru - rv) < 1e-8;
            const major = Math.max(ru, rv);
            const minor = Math.min(ru, rv);
            const cDist = Math.sqrt(Math.max(0, major * major - minor * minor));
            const eccentricity = isCircle ? 0 : cDist / major;
            const foci = [];
            const vertices = [
                rotatePoint(u0 + ru, v0, 0, 0, cosT, sinT),
                rotatePoint(u0 - ru, v0, 0, 0, cosT, sinT),
                rotatePoint(u0, v0 + rv, 0, 0, cosT, sinT),
                rotatePoint(u0, v0 - rv, 0, 0, cosT, sinT),
            ];
            const directrices = [];
            if (isCircle) {
                foci.push(center);
            }
            else if (ru >= rv) {
                foci.push(rotatePoint(u0 - cDist, v0, 0, 0, cosT, sinT), rotatePoint(u0 + cDist, v0, 0, 0, cosT, sinT));
                if (cDist > EPS) {
                    const dOff = (ru * ru) / cDist;
                    directrices.push(rotateLine(1, 0, -(-dOff), u0, v0, cosT, sinT), rotateLine(1, 0, -dOff, u0, v0, cosT, sinT));
                }
            }
            else {
                foci.push(rotatePoint(u0, v0 - cDist, 0, 0, cosT, sinT), rotatePoint(u0, v0 + cDist, 0, 0, cosT, sinT));
                if (cDist > EPS) {
                    const dOff = (rv * rv) / cDist;
                    directrices.push(rotateLine(0, 1, -(-dOff), u0, v0, cosT, sinT), rotateLine(0, 1, -dOff, u0, v0, cosT, sinT));
                }
            }
            return deepFreeze({
                conicType: isCircle ? 'circle' : 'ellipse',
                discriminant,
                center,
                eccentricity,
                foci,
                vertices,
                rotationAngleRad: cleanZero(theta),
                rotationAngleDeg: rotDeg,
                semiMajor: major,
                semiMinor: minor,
                focalHalfDistance: cDist,
                parameter: null,
                latusRectum: (2 * minor * minor) / major,
                isDegenerate: false,
                canonicalEquation: `u^2/${Number((ru * ru).toFixed(6))} + v^2/${Number((rv * rv).toFixed(6))} = 1`,
                canonicalLatex: `\\frac{u^2}{${Number((ru * ru).toFixed(6))}} + \\frac{v^2}{${Number((rv * rv).toFixed(6))}} = 1`,
                directrices,
                asymptotes: [],
                tangents,
            });
        }
        // Hyperbolic type (Ap * Cp < 0)
        if (Math.abs(K) < 1e-10) {
            // Intersecting lines: |Ap| u'^2 - |Cp| v'^2 = 0
            const su = Math.sqrt(Math.abs(Ap));
            const sv = Math.sqrt(Math.abs(Cp));
            return deepFreeze({
                conicType: 'degenerate-lines',
                discriminant,
                center,
                eccentricity: null,
                foci: [],
                vertices: [center],
                rotationAngleRad: cleanZero(theta),
                rotationAngleDeg: rotDeg,
                semiMajor: null,
                semiMinor: null,
                focalHalfDistance: null,
                parameter: null,
                latusRectum: null,
                isDegenerate: true,
                canonicalEquation: `${Number(su.toFixed(6))}*u ± ${Number(sv.toFixed(6))}*v = 0`,
                canonicalLatex: `${Number(su.toFixed(6))}u \\pm ${Number(sv.toFixed(6))}v = 0`,
                directrices: [],
                asymptotes: [
                    rotateLine(su, -sv, 0, u0, v0, cosT, sinT),
                    rotateLine(su, sv, 0, u0, v0, cosT, sinT),
                ],
                tangents,
            });
        }
        const uIsTransverse = K / Ap > 0;
        const a = Math.sqrt(uIsTransverse ? K / Ap : K / Cp);
        const b = Math.sqrt(uIsTransverse ? -K / Cp : -K / Ap);
        const cDist = Math.hypot(a, b);
        const eccentricity = cDist / a;
        const dOff = (a * a) / cDist;
        let foci;
        let vertices;
        let directrices;
        let asymptotes;
        if (uIsTransverse) {
            foci = [
                rotatePoint(u0 - cDist, v0, 0, 0, cosT, sinT),
                rotatePoint(u0 + cDist, v0, 0, 0, cosT, sinT),
            ];
            vertices = [
                rotatePoint(u0 - a, v0, 0, 0, cosT, sinT),
                rotatePoint(u0 + a, v0, 0, 0, cosT, sinT),
            ];
            directrices = [
                rotateLine(1, 0, dOff, u0, v0, cosT, sinT),
                rotateLine(1, 0, -dOff, u0, v0, cosT, sinT),
            ];
            asymptotes = [
                rotateLine(b, -a, 0, u0, v0, cosT, sinT),
                rotateLine(b, a, 0, u0, v0, cosT, sinT),
            ];
        }
        else {
            foci = [
                rotatePoint(u0, v0 - cDist, 0, 0, cosT, sinT),
                rotatePoint(u0, v0 + cDist, 0, 0, cosT, sinT),
            ];
            vertices = [
                rotatePoint(u0, v0 - a, 0, 0, cosT, sinT),
                rotatePoint(u0, v0 + a, 0, 0, cosT, sinT),
            ];
            directrices = [
                rotateLine(0, 1, dOff, u0, v0, cosT, sinT),
                rotateLine(0, 1, -dOff, u0, v0, cosT, sinT),
            ];
            asymptotes = [
                rotateLine(a, -b, 0, u0, v0, cosT, sinT),
                rotateLine(a, b, 0, u0, v0, cosT, sinT),
            ];
        }
        return deepFreeze({
            conicType: 'hyperbola',
            discriminant,
            center,
            eccentricity,
            foci,
            vertices,
            rotationAngleRad: cleanZero(theta),
            rotationAngleDeg: rotDeg,
            semiMajor: a,
            semiMinor: b,
            focalHalfDistance: cDist,
            parameter: null,
            latusRectum: (2 * b * b) / a,
            isDegenerate: false,
            canonicalEquation: `${uIsTransverse ? 'u^2' : 'v^2'}/${Number((a * a).toFixed(6))} - ${uIsTransverse ? 'v^2' : 'u^2'}/${Number((b * b).toFixed(6))} = 1`,
            canonicalLatex: `\\frac{${uIsTransverse ? 'u^2' : 'v^2'}}{${Number((a * a).toFixed(6))}} - \\frac{${uIsTransverse ? 'v^2' : 'u^2'}}{${Number((b * b).toFixed(6))}} = 1`,
            directrices,
            asymptotes,
            tangents,
        });
    }
    // Parabolic type: exactly one of Ap, Cp is zero
    if (Math.abs(Ap) >= EPS) {
        // Ap*u^2 + Dp*u + Ep*v + Fp = 0
        const u0 = -Dp / (2 * Ap);
        const rem = Fp - Ap * u0 * u0;
        if (Math.abs(Ep) < EPS) {
            // Degenerate parallel lines: Ap*(u - u0)^2 + rem = 0
            return deepFreeze({
                conicType: 'degenerate-lines',
                discriminant,
                center: rotatePoint(u0, 0, 0, 0, cosT, sinT),
                eccentricity: 1,
                foci: [],
                vertices: [],
                rotationAngleRad: cleanZero(theta),
                rotationAngleDeg: rotDeg,
                semiMajor: null,
                semiMinor: null,
                focalHalfDistance: null,
                parameter: null,
                latusRectum: null,
                isDegenerate: true,
                canonicalEquation: `parallel/coincident lines`,
                canonicalLatex: `\\text{parallel lines}`,
                directrices: [],
                asymptotes: [],
                tangents,
            });
        }
        const v0 = -rem / Ep;
        const p = cleanZero(-Ep / (4 * Ap)); // (u - u0)^2 = 4p(v - v0)
        const vertex = rotatePoint(u0, v0, 0, 0, cosT, sinT);
        const focus = rotatePoint(u0, v0 + p, 0, 0, cosT, sinT);
        const directrix = rotateLine(0, 1, p, u0, v0, cosT, sinT);
        return deepFreeze({
            conicType: 'parabola',
            discriminant,
            center: vertex,
            eccentricity: 1,
            foci: [focus],
            vertices: [vertex],
            rotationAngleRad: cleanZero(theta),
            rotationAngleDeg: rotDeg,
            semiMajor: null,
            semiMinor: null,
            focalHalfDistance: Math.abs(p),
            parameter: p,
            latusRectum: 4 * Math.abs(p),
            isDegenerate: false,
            canonicalEquation: `u^2 = ${Number((4 * p).toFixed(6))}*v`,
            canonicalLatex: `u^2 = ${Number((4 * p).toFixed(6))}v`,
            directrices: [directrix],
            asymptotes: [],
            tangents,
        });
    }
    // Cp*v^2 + Ep*v + Dp*u + Fp = 0
    const v0 = -Ep / (2 * Cp);
    const rem = Fp - Cp * v0 * v0;
    if (Math.abs(Dp) < EPS) {
        return deepFreeze({
            conicType: 'degenerate-lines',
            discriminant,
            center: rotatePoint(0, v0, 0, 0, cosT, sinT),
            eccentricity: 1,
            foci: [],
            vertices: [],
            rotationAngleRad: cleanZero(theta),
            rotationAngleDeg: rotDeg,
            semiMajor: null,
            semiMinor: null,
            focalHalfDistance: null,
            parameter: null,
            latusRectum: null,
            isDegenerate: true,
            canonicalEquation: `parallel/coincident lines`,
            canonicalLatex: `\\text{parallel lines}`,
            directrices: [],
            asymptotes: [],
            tangents,
        });
    }
    const u0 = -rem / Dp;
    const p = cleanZero(-Dp / (4 * Cp)); // (v - v0)^2 = 4p(u - u0)
    const vertex = rotatePoint(u0, v0, 0, 0, cosT, sinT);
    const focus = rotatePoint(u0 + p, v0, 0, 0, cosT, sinT);
    const directrix = rotateLine(1, 0, p, u0, v0, cosT, sinT);
    return deepFreeze({
        conicType: 'parabola',
        discriminant,
        center: vertex,
        eccentricity: 1,
        foci: [focus],
        vertices: [vertex],
        rotationAngleRad: cleanZero(theta),
        rotationAngleDeg: rotDeg,
        semiMajor: null,
        semiMinor: null,
        focalHalfDistance: Math.abs(p),
        parameter: p,
        latusRectum: 4 * Math.abs(p),
        isDegenerate: false,
        canonicalEquation: `v^2 = ${Number((4 * p).toFixed(6))}*u`,
        canonicalLatex: `v^2 = ${Number((4 * p).toFixed(6))}u`,
        directrices: [directrix],
        asymptotes: [],
        tangents,
    });
}
export function sampleConicCurvePath(conic, options = {}) {
    const analysis = analyzeConicFull(conic);
    const samples = options.samples ?? 180;
    if (analysis.conicType === 'circle' || analysis.conicType === 'ellipse') {
        const info = conic.coeffs;
        const theta = analysis.rotationAngleRad;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const Ap = info.A * cosT * cosT + info.B * sinT * cosT + info.C * sinT * sinT;
        const Cp = info.A * sinT * sinT - info.B * sinT * cosT + info.C * cosT * cosT;
        const [cx, cy] = analysis.center;
        const maj = analysis.semiMajor ?? conic.radius ?? conic.a ?? 1;
        const min = analysis.semiMinor ?? conic.radius ?? conic.b ?? 1;
        const ru = Ap <= Cp ? maj : min;
        const rv = Ap <= Cp ? min : maj;
        const pts = [];
        for (let i = 0; i <= samples; i += 1) {
            const t = (2 * Math.PI * i) / samples;
            pts.push(rotatePoint(ru * Math.cos(t), rv * Math.sin(t), cx, cy, cosT, sinT));
        }
        return deepFreeze(pts);
    }
    // Fallback for hyperbola / parabola: Marching Squares inside bounds centered around vertex/center
    const [cx, cy] = analysis.center;
    const bounds = options.bounds ?? { x: [cx - 6, cx + 6], y: [cy - 6, cy + 6] };
    const ms = extractMarchingSquares((x, y) => conic.evaluate(x, y), bounds, Math.min(80, Math.max(24, Math.round(samples / 2))), 0);
    return deepFreeze(ms.contours.flat());
}
// ============================================================================
// STT 86: Marching Squares & Implicit Curve Analysis F(x, y) = 0
// ============================================================================
function deriv1(fn, x, h = 1e-5) {
    const f1 = fn(x + h);
    const f2 = fn(x - h);
    const f3 = fn(x + 2 * h);
    const f4 = fn(x - 2 * h);
    if (Number.isFinite(f3) && Number.isFinite(f4) && Number.isFinite(f1) && Number.isFinite(f2)) {
        return (-f3 + 8 * f1 - 8 * f2 + f4) / (12 * h);
    }
    return (f1 - f2) / (2 * h);
}
function simpsonComposite(fn, a, b, steps, signal, operation) {
    if (a === b)
        return 0;
    const sign = a > b ? -1 : 1;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const n = steps % 2 === 0 ? steps : steps + 1;
    const h = (hi - lo) / n;
    const terms = [fn(lo), fn(hi)];
    for (let i = 1; i < n; i += 1) {
        if (i % 500 === 0)
            checkAborted(signal, operation);
        const x = lo + i * h;
        const y = fn(x);
        if (!Number.isFinite(y)) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, `Integrand is non-finite at x = ${x}.`);
        }
        terms.push((i % 2 === 0 ? 2 : 4) * y);
    }
    return (sign * kahanSum(terms) * h) / 3;
}
export function extractMarchingSquares(fn, bounds, resolution, level = 0, signal, operation = 'computeImplicitAnalysis') {
    const [xMin, xMax] = validateRange(bounds.x, operation);
    const [yMin, yMax] = validateRange(bounds.y, operation);
    const n = Math.max(4, Math.round(validateFinite(resolution, operation, 'resolution')));
    enforceLimit(n * n, MAX_GRID_CELLS, operation, 'resolution^2');
    const dx = (xMax - xMin) / n;
    const dy = (yMax - yMin) / n;
    // Evaluate grid (n+1) x (n+1)
    const grid = [];
    for (let j = 0; j <= n; j += 1) {
        if (j % 25 === 0)
            checkAborted(signal, operation);
        const y = j === n ? yMax : yMin + j * dy;
        const row = [];
        for (let i = 0; i <= n; i += 1) {
            const x = i === n ? xMax : xMin + i * dx;
            const val = fn(x, y) - level;
            row.push(Number.isFinite(val) ? val : Number.NaN);
        }
        grid.push(row);
    }
    const interp = (x1, y1, v1, x2, y2, v2) => {
        const denom = v1 - v2;
        const t = Math.abs(denom) < 1e-15 ? 0.5 : Math.max(0, Math.min(1, v1 / denom));
        return [cleanZero(x1 + t * (x2 - x1)), cleanZero(y1 + t * (y2 - y1))];
    };
    // Edge indices:
    // 0: bottom (00 -> 10)
    // 1: right  (10 -> 11)
    // 2: top    (01 -> 11)
    // 3: left   (00 -> 01)
    const EDGE_TABLE = {
        0: [],
        1: [[3, 0]],
        2: [[0, 1]],
        3: [[3, 1]],
        4: [[1, 2]],
        5: [[3, 2], [0, 1]],
        6: [[0, 2]],
        7: [[3, 2]],
        8: [[2, 3]],
        9: [[0, 2]],
        10: [[0, 3], [1, 2]],
        11: [[1, 2]],
        12: [[1, 3]],
        13: [[0, 1]],
        14: [[0, 3]],
        15: [],
    };
    const segments = [];
    for (let j = 0; j < n; j += 1) {
        if (j % 25 === 0)
            checkAborted(signal, operation);
        const y0 = yMin + j * dy;
        const y1 = j === n - 1 ? yMax : y0 + dy;
        const row0 = grid[j];
        const row1 = grid[j + 1];
        for (let i = 0; i < n; i += 1) {
            const x0 = xMin + i * dx;
            const x1 = i === n - 1 ? xMax : x0 + dx;
            const v00 = row0[i]; // bottom-left
            const v10 = row0[i + 1]; // bottom-right
            const v11 = row1[i + 1]; // top-right
            const v01 = row1[i]; // top-left
            if (!Number.isFinite(v00) || !Number.isFinite(v10) || !Number.isFinite(v11) || !Number.isFinite(v01)) {
                continue;
            }
            // Bit order: v01(8) | v11(4) | v10(2) | v00(1)
            const mask = (v01 > 0 ? 8 : 0) | (v11 > 0 ? 4 : 0) | (v10 > 0 ? 2 : 0) | (v00 > 0 ? 1 : 0);
            if (mask === 0 || mask === 15)
                continue;
            let pairs = EDGE_TABLE[mask];
            if (mask === 5 || mask === 10) {
                const vCenter = fn(0.5 * (x0 + x1), 0.5 * (y0 + y1)) - level;
                const centerPos = Number.isFinite(vCenter) ? vCenter > 0 : false;
                if (mask === 5) {
                    pairs = centerPos ? [[3, 2], [0, 1]] : [[3, 0], [1, 2]];
                }
                else {
                    pairs = centerPos ? [[0, 3], [1, 2]] : [[3, 2], [0, 1]];
                }
            }
            const edgePt = (e) => {
                if (e === 0)
                    return interp(x0, y0, v00, x1, y0, v10);
                if (e === 1)
                    return interp(x1, y0, v10, x1, y1, v11);
                if (e === 2)
                    return interp(x0, y1, v01, x1, y1, v11);
                return interp(x0, y0, v00, x0, y1, v01);
            };
            for (const [e1, e2] of pairs) {
                const p1 = edgePt(e1);
                const p2 = edgePt(e2);
                if (Math.hypot(p1[0] - p2[0], p1[1] - p2[1]) > 1e-12) {
                    segments.push([p1, p2]);
                }
            }
        }
    }
    // Chain adjacent segments into polylines
    const tol = Math.max(dx, dy) * 1e-4 + 1e-9;
    const used = new Uint8Array(segments.length);
    const contours = [];
    const samePt = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= tol;
    for (let i = 0; i < segments.length; i += 1) {
        if (used[i])
            continue;
        used[i] = 1;
        const chain = [segments[i][0], segments[i][1]];
        let extended = true;
        while (extended) {
            extended = false;
            const head = chain[0];
            const tail = chain[chain.length - 1];
            for (let j = 0; j < segments.length; j += 1) {
                if (used[j])
                    continue;
                const [a, b] = segments[j];
                if (samePt(tail, a)) {
                    used[j] = 1;
                    chain.push(b);
                    extended = true;
                    break;
                }
                if (samePt(tail, b)) {
                    used[j] = 1;
                    chain.push(a);
                    extended = true;
                    break;
                }
                if (samePt(head, b)) {
                    used[j] = 1;
                    chain.unshift(a);
                    extended = true;
                    break;
                }
                if (samePt(head, a)) {
                    used[j] = 1;
                    chain.unshift(b);
                    extended = true;
                    break;
                }
            }
        }
        contours.push(chain);
    }
    let totalArcLength = 0;
    for (const [p1, p2] of segments) {
        totalArcLength += Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    }
    return {
        segments,
        contours,
        totalArcLength: cleanZero(totalArcLength),
    };
}
export function computeImplicitAnalysis(target, options = {}) {
    assertPlainObject(options, 'computeImplicitAnalysis');
    rejectUnknownKeys(options, ['bounds', 'resolution', 'at', 'level', 'signal'], 'computeImplicitAnalysis');
    checkAborted(options.signal, 'computeImplicitAnalysis');
    let evalFn;
    let exprStr;
    let entityBounds = { x: [-5, 5], y: [-5, 5] };
    if (typeof target === 'string') {
        exprStr = target.trim();
        const compiled = compileExpression(exprStr);
        evalFn = (x, y) => compiled({ x, y });
    }
    else if (typeof target === 'object' && target !== null && 'kind' in target) {
        if (target.kind !== 'implicit') {
            throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, 'computeImplicitAnalysis', `Expected an ImplicitEntity, received "${String(target.kind)}".`);
        }
        exprStr = target.expr;
        entityBounds = target.bounds;
        evalFn = (x, y) => target.evaluate(x, y);
    }
    else {
        throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeImplicitAnalysis', 'Expected an ImplicitEntity or expression string F(x, y).');
    }
    const bounds = options.bounds
        ? {
            x: validateRange(options.bounds.x, 'computeImplicitAnalysis'),
            y: validateRange(options.bounds.y, 'computeImplicitAnalysis'),
        }
        : entityBounds;
    const resolution = options.resolution !== undefined
        ? Math.max(4, Math.round(validateFinite(options.resolution, 'computeImplicitAnalysis', 'resolution')))
        : 64;
    const level = options.level !== undefined ? validateFinite(options.level, 'computeImplicitAnalysis', 'level') : 0;
    const ms = extractMarchingSquares(evalFn, bounds, resolution, level, options.signal, 'computeImplicitAnalysis');
    let tangent = null;
    if (options.at !== undefined) {
        if (!Array.isArray(options.at) || options.at.length !== 2) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeImplicitAnalysis', 'Field "at" must be a [x0, y0] point tuple.');
        }
        const x0 = validateFinite(options.at[0], 'computeImplicitAnalysis', 'at[0]');
        const y0 = validateFinite(options.at[1], 'computeImplicitAnalysis', 'at[1]');
        const val = evalFn(x0, y0);
        let fx = Number.NaN;
        let fy = Number.NaN;
        if (exprStr) {
            try {
                const ast = parseExpression(exprStr);
                const dxAst = trySymbolicDerivativeAst(ast, 'x', 1);
                const dyAst = trySymbolicDerivativeAst(ast, 'y', 1);
                const entityParams = typeof target === 'object' && target !== null && 'params' in target ? target.params : {};
                if (dxAst && dyAst) {
                    fx = evaluateAst(dxAst, { ...entityParams, x: x0, y: y0 });
                    fy = evaluateAst(dyAst, { ...entityParams, x: x0, y: y0 });
                }
            }
            catch {
                fx = Number.NaN;
                fy = Number.NaN;
            }
        }
        if (!Number.isFinite(fx))
            fx = deriv1((x) => evalFn(x, y0), x0);
        if (!Number.isFinite(fy))
            fy = deriv1((y) => evalFn(x0, y), y0);
        fx = cleanZero(fx);
        fy = cleanZero(fy);
        const norm = Math.hypot(fx, fy);
        const isSingular = norm < 1e-10;
        const isVerticalTangent = !isSingular && Math.abs(fy) < 1e-10;
        const isHorizontalTangent = !isSingular && Math.abs(fx) < 1e-10;
        // Tangent: fx*(x - x0) + fy*(y - y0) = 0
        // Normal:  fy*(x - x0) - fx*(y - y0) = 0
        const tangentLine = isSingular
            ? null
            : buildConicLineEquation(fx, fy, -(fx * x0 + fy * y0));
        const normalLine = isSingular
            ? null
            : buildConicLineEquation(fy, -fx, -(fy * x0 - fx * y0));
        tangent = {
            point: [x0, y0],
            value: cleanZero(val),
            fx,
            fy,
            gradient: [fx, fy],
            isSingular,
            isVerticalTangent,
            isHorizontalTangent,
            tangentLine,
            normalLine,
        };
    }
    let pointsCount = 0;
    for (const c of ms.contours)
        pointsCount += c.length;
    return deepFreeze({
        kind: 'implicit-analysis',
        level,
        bounds,
        resolution,
        segments: ms.segments,
        contours: ms.contours,
        totalArcLength: ms.totalArcLength,
        pointsCount,
        tangent,
    });
}
// ============================================================================
// STT 85: Polar Curve Calculus Analysis r = r(theta)
// ============================================================================
function computePolarTangentAt(polar, theta) {
    const r = cleanZero(polar.evaluateRadius(theta));
    const dr = cleanZero(deriv1((t) => polar.evaluateRadius(t), theta));
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    const x0 = cleanZero(r * c);
    const y0 = cleanZero(r * s);
    const dx = cleanZero(dr * c - r * s);
    const dy = cleanZero(dr * s + r * c);
    const isVertical = Math.abs(dx) < 1e-9 && Math.abs(dy) >= 1e-9;
    const isHorizontal = Math.abs(dy) < 1e-9 && Math.abs(dx) >= 1e-9;
    const slope = isVertical || Math.hypot(dx, dy) < 1e-11 ? null : cleanZero(dy / dx);
    // Line through (x0, y0) with direction (dx, dy): dy*(x - x0) - dx*(y - y0) = 0
    const line = Math.hypot(dx, dy) < 1e-11
        ? buildConicLineEquation(Math.sin(theta), -Math.cos(theta), 0)
        : buildConicLineEquation(dy, -dx, dx * y0 - dy * x0);
    return {
        theta: cleanZero(theta),
        r,
        drDtheta: dr,
        point: [x0, y0],
        dxDtheta: dx,
        dyDtheta: dy,
        slope,
        isVertical,
        isHorizontal,
        line,
    };
}
function scanRoots1D(fn, a, b, samples, signal, operation = 'computePolarAnalysis') {
    const roots = [];
    const step = (b - a) / samples;
    const pushUnique = (v) => {
        const clean = cleanZero(v);
        if (roots.every((r) => Math.abs(r - clean) > 1e-5))
            roots.push(clean);
    };
    let prevT = a;
    let prevY = fn(prevT);
    if (Number.isFinite(prevY) && Math.abs(prevY) < 1e-8)
        pushUnique(prevT);
    for (let i = 1; i <= samples; i += 1) {
        if (i % 200 === 0)
            checkAborted(signal, operation);
        const t = i === samples ? b : a + i * step;
        const y = fn(t);
        if (Number.isFinite(prevY) && Number.isFinite(y)) {
            if (Math.abs(y) < 1e-8) {
                pushUnique(t);
            }
            else if (prevY * y < 0) {
                let lo = prevT;
                let hi = t;
                let flo = prevY;
                for (let it = 0; it < 60; it += 1) {
                    const mid = 0.5 * (lo + hi);
                    const fmid = fn(mid);
                    if (!Number.isFinite(fmid))
                        break;
                    if (Math.abs(fmid) < 1e-10 || (hi - lo) * 0.5 < 1e-10) {
                        pushUnique(mid);
                        break;
                    }
                    if (flo * fmid <= 0)
                        hi = mid;
                    else {
                        lo = mid;
                        flo = fmid;
                    }
                }
            }
        }
        prevT = t;
        prevY = y;
    }
    return roots;
}
export function computePolarAnalysis(polar, options = {}) {
    if (!polar || polar.kind !== 'polar') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.WRONG_KIND, 'computePolarAnalysis', 'Expected a PolarEntity.');
    }
    assertPlainObject(options, 'computePolarAnalysis');
    rejectUnknownKeys(options, ['range', 'at', 'steps', 'samples', 'signal'], 'computePolarAnalysis');
    checkAborted(options.signal, 'computePolarAnalysis');
    const thetaRange = options.range ? validateRange(options.range, 'computePolarAnalysis') : polar.thetaRange;
    const [a, b] = thetaRange;
    const steps = options.steps !== undefined
        ? Math.max(20, Math.round(validateFinite(options.steps, 'computePolarAnalysis', 'steps')))
        : 400;
    enforceLimit(steps, MAX_SIMPSON_STEPS, 'computePolarAnalysis', 'steps');
    const samples = options.samples !== undefined
        ? Math.max(20, Math.round(validateFinite(options.samples, 'computePolarAnalysis', 'samples')))
        : 240;
    enforceLimit(samples, MAX_SIMPSON_STEPS, 'computePolarAnalysis', 'samples');
    const rFn = (th) => polar.evaluateRadius(th);
    const arcLength = cleanZero(simpsonComposite((th) => Math.hypot(rFn(th), deriv1(rFn, th)), a, b, steps, options.signal, 'computePolarAnalysis'));
    const sectorArea = cleanZero(0.5 *
        simpsonComposite((th) => {
            const r = rFn(th);
            return r * r;
        }, a, b, steps, options.signal, 'computePolarAnalysis'));
    let rMin = Infinity;
    let rMax = -Infinity;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i <= samples; i += 1) {
        if (i % 250 === 0)
            checkAborted(options.signal, 'computePolarAnalysis');
        const th = i === samples ? b : a + ((b - a) * i) / samples;
        const r = rFn(th);
        if (Number.isFinite(r)) {
            if (r < rMin)
                rMin = r;
            if (r > rMax)
                rMax = r;
            const x = r * Math.cos(th);
            const y = r * Math.sin(th);
            if (x < minX)
                minX = x;
            if (x > maxX)
                maxX = x;
            if (y < minY)
                minY = y;
            if (y > maxY)
                maxY = y;
        }
    }
    const poleAngles = scanRoots1D(rFn, a, b, samples, options.signal, 'computePolarAnalysis');
    // Symmetry tests
    const testAngles = [0.23, 0.71, 1.19, 1.87, 2.51];
    const symX = testAngles.every((t) => Math.abs(rFn(-t) - rFn(t)) < 1e-6);
    const symY = testAngles.every((t) => Math.abs(rFn(Math.PI - t) - rFn(t)) < 1e-6);
    const symO = testAngles.every((t) => Math.abs(rFn(t + Math.PI) - rFn(t)) < 1e-6);
    // Horizontal & vertical tangents
    const dxFn = (th) => deriv1(rFn, th) * Math.cos(th) - rFn(th) * Math.sin(th);
    const dyFn = (th) => deriv1(rFn, th) * Math.sin(th) + rFn(th) * Math.cos(th);
    const hAngles = scanRoots1D(dyFn, a, b, samples, options.signal, 'computePolarAnalysis');
    const vAngles = scanRoots1D(dxFn, a, b, samples, options.signal, 'computePolarAnalysis');
    const horizontalTangents = [];
    for (const th of hAngles) {
        if (Math.abs(dxFn(th)) > 1e-6) {
            horizontalTangents.push(computePolarTangentAt(polar, th));
        }
    }
    const verticalTangents = [];
    for (const th of vAngles) {
        if (Math.abs(dyFn(th)) > 1e-6) {
            verticalTangents.push(computePolarTangentAt(polar, th));
        }
    }
    const tangent = options.at !== undefined
        ? computePolarTangentAt(polar, validateFinite(options.at, 'computePolarAnalysis', 'at'))
        : null;
    return deepFreeze({
        kind: 'polar-analysis',
        thetaRange,
        arcLength,
        sectorArea,
        rMin: cleanZero(rMin),
        rMax: cleanZero(rMax),
        poleAngles,
        symmetry: {
            xAxis: symX,
            yAxis: symY,
            origin: symO,
        },
        bounds: {
            x: [cleanZero(minX), cleanZero(maxX)],
            y: [cleanZero(minY), cleanZero(maxY)],
        },
        tangent,
        horizontalTangents,
        verticalTangents,
    });
}
export function polarTangentAtLineEquation(polar, theta, operation) {
    const info = computePolarTangentAt(polar, theta);
    if (info.isVertical || info.slope === null || info.line.intercept === null) {
        throw new FastCalcError(FASTCALC_ERROR_CODES.COMPUTATION_FAILED, operation, `Polar tangent at theta = ${theta} is vertical.`);
    }
    const slope = info.slope;
    const intercept = info.line.intercept;
    return deepFreeze({
        point: info.point,
        slope,
        intercept,
        equation: info.line.equation,
        evaluate: (x) => slope * x + intercept,
    });
}
