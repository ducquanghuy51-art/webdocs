/** Error function erf(x) via Abramowitz & Stegun 7.1.26 (~1.5e-7 accuracy). */
export function erfApprox(x) {
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * ax);
    const y = 1 -
        (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
            t) *
            Math.exp(-ax * ax);
    return sign * y;
}
export function normalPdf(x, mu = 0, sigma = 1) {
    const z = (x - mu) / sigma;
    return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}
export function normalCdf(x, mu = 0, sigma = 1) {
    return 0.5 * (1 + erfApprox((x - mu) / (sigma * Math.SQRT2)));
}
/** Acklam's inverse standard normal CDF (~1.15e-9 accuracy). */
export function normalQuantile(p, mu = 0, sigma = 1) {
    if (p <= 0)
        return -Infinity;
    if (p >= 1)
        return Infinity;
    if (p === 0.5)
        return mu;
    const a = [
        -3.969683028665376e1,
        2.209460984245205e2,
        -2.759285104469687e2,
        1.38357751867269e2,
        -3.066479806614716e1,
        2.506628277459239,
    ];
    const b = [
        -5.447609879822406e1,
        1.615858368580409e2,
        -1.556989798598866e2,
        6.680131188771972e1,
        -1.328068155288572e1,
    ];
    const c = [
        -7.784894002430293e-3,
        -3.223964580411365e-1,
        -2.400758277161838,
        -2.549732539343734,
        4.374664141464968,
        2.938163982698783,
    ];
    const d = [
        7.784695709041462e-3,
        3.224671290700398e-1,
        2.445134137142996,
        3.754408661907416,
    ];
    const pLow = 0.02425;
    const pHigh = 1 - pLow;
    let z;
    if (p < pLow) {
        const q = Math.sqrt(-2 * Math.log(p));
        z =
            (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
                ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    else if (p <= pHigh) {
        const q = p - 0.5;
        const r = q * q;
        z =
            ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
                (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    }
    else {
        const q = Math.sqrt(-2 * Math.log(1 - p));
        z =
            -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
                ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    return mu + sigma * z;
}
export function multiplyMatrices(a, b) {
    const n = a.length;
    const out = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i += 1) {
        for (let k = 0; k < n; k += 1) {
            const aik = a[i][k];
            if (aik === 0)
                continue;
            for (let j = 0; j < n; j += 1) {
                out[i][j] = out[i][j] + aik * b[k][j];
            }
        }
    }
    return out;
}
export function powerMatrix(mat, exp) {
    const n = mat.length;
    let res = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
    let base = mat.map((r) => [...r]);
    let e = exp;
    while (e > 0) {
        if ((e & 1) === 1)
            res = multiplyMatrices(res, base);
        e >>= 1;
        if (e > 0)
            base = multiplyMatrices(base, base);
    }
    return res;
}
export function vecMulMat(vec, mat) {
    const n = vec.length;
    const out = new Array(n).fill(0);
    for (let i = 0; i < n; i += 1) {
        const vi = vec[i];
        if (vi === 0)
            continue;
        for (let j = 0; j < n; j += 1) {
            out[j] = out[j] + vi * mat[i][j];
        }
    }
    return out;
}
/** Solve pi * P = pi with sum(pi) = 1 using Gaussian elimination. */
export function solveStationaryDistribution(P) {
    const n = P.length;
    if (n === 0)
        return [];
    if (n === 1)
        return [1];
    // Build n x (n+1) system: (P^T - I) pi = 0, replacing last row with sum(pi) = 1
    const A = Array.from({ length: n }, (_, i) => {
        const row = new Array(n + 1).fill(0);
        if (i === n - 1) {
            for (let j = 0; j < n; j += 1)
                row[j] = 1;
            row[n] = 1;
        }
        else {
            for (let j = 0; j < n; j += 1) {
                row[j] = P[j][i] - (i === j ? 1 : 0);
            }
            row[n] = 0;
        }
        return row;
    });
    for (let col = 0; col < n; col += 1) {
        let pivot = col;
        let maxVal = Math.abs(A[col][col]);
        for (let r = col + 1; r < n; r += 1) {
            if (Math.abs(A[r][col]) > maxVal) {
                maxVal = Math.abs(A[r][col]);
                pivot = r;
            }
        }
        if (maxVal < 1e-12)
            return null;
        if (pivot !== col) {
            const tmp = A[col];
            A[col] = A[pivot];
            A[pivot] = tmp;
        }
        const diag = A[col][col];
        for (let j = col; j <= n; j += 1)
            A[col][j] = A[col][j] / diag;
        for (let r = 0; r < n; r += 1) {
            if (r === col)
                continue;
            const factor = A[r][col];
            if (Math.abs(factor) < 1e-15)
                continue;
            for (let j = col; j <= n; j += 1) {
                A[r][j] = A[r][j] - factor * A[col][j];
            }
        }
    }
    const pi = A.map((row) => Math.max(0, row[n]));
    const sum = pi.reduce((a, b) => a + b, 0);
    if (sum <= 0)
        return null;
    return pi.map((x) => x / sum);
}
export function createDeterministicRng(seed = 42) {
    let state = Math.floor(seed) % 2147483647;
    if (state <= 0)
        state += 2147483646;
    return () => {
        state = (state * 48271) % 2147483647;
        return (state - 1) / 2147483646;
    };
}
/** Lanczos approximation of ln(Gamma(z)) for z > 0. */
export function logGamma(z) {
    const cof = [
        76.18009172947146,
        -86.50532032941677,
        24.01409824083091,
        -1.231739572450155,
        0.1208650973866179e-2,
        -0.5395239384953e-5,
    ];
    let x = z;
    let y = z;
    let tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j < 6; j += 1) {
        y += 1;
        ser += cof[j] / y;
    }
    return -tmp + Math.log((2.5066282746310005 * ser) / x);
}
/** Regularized lower incomplete gamma P(a, x) = 1 - Q(a, x). */
export function gammaP(a, x) {
    if (x <= 0)
        return 0;
    if (x < a + 1) {
        let ap = a;
        let sum = 1 / a;
        let del = sum;
        for (let n = 1; n <= 200; n += 1) {
            ap += 1;
            del *= x / ap;
            sum += del;
            if (Math.abs(del) < Math.abs(sum) * 1e-13)
                break;
        }
        return Math.min(1, Math.max(0, sum * Math.exp(-x + a * Math.log(x) - logGamma(a))));
    }
    return 1 - gammaQ(a, x);
}
/** Regularized upper incomplete gamma Q(a, x) via continued fraction. */
export function gammaQ(a, x) {
    if (x <= 0)
        return 1;
    if (x < a + 1)
        return 1 - gammaP(a, x);
    let b = x + 1 - a;
    let c = 1 / 1e-30;
    let d = 1 / b;
    let h = d;
    for (let i = 1; i <= 200; i += 1) {
        const an = -i * (i - a);
        b += 2;
        d = an * d + b;
        if (Math.abs(d) < 1e-30)
            d = 1e-30;
        c = b + an / c;
        if (Math.abs(c) < 1e-30)
            c = 1e-30;
        d = 1 / d;
        const del = d * c;
        h *= del;
        if (Math.abs(del - 1) < 1e-13)
            break;
    }
    return Math.min(1, Math.max(0, Math.exp(-x + a * Math.log(x) - logGamma(a)) * h));
}
function betaCf(a, b, x) {
    const qab = a + b;
    const qap = a + 1;
    const qam = a - 1;
    let c = 1;
    let d = 1 - (qab * x) / qap;
    if (Math.abs(d) < 1e-30)
        d = 1e-30;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= 200; m += 1) {
        const m2 = 2 * m;
        let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
        d = 1 + aa * d;
        if (Math.abs(d) < 1e-30)
            d = 1e-30;
        c = 1 + aa / c;
        if (Math.abs(c) < 1e-30)
            c = 1e-30;
        d = 1 / d;
        h *= d * c;
        aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
        d = 1 + aa * d;
        if (Math.abs(d) < 1e-30)
            d = 1e-30;
        c = 1 + aa / c;
        if (Math.abs(c) < 1e-30)
            c = 1e-30;
        d = 1 / d;
        const del = d * c;
        h *= del;
        if (Math.abs(del - 1) < 1e-13)
            break;
    }
    return h;
}
/** Regularized incomplete beta I_x(a, b). */
export function betaInc(x, a, b) {
    if (x <= 0)
        return 0;
    if (x >= 1)
        return 1;
    const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) {
        return Math.min(1, Math.max(0, (bt * betaCf(a, b, x)) / a));
    }
    return Math.min(1, Math.max(0, 1 - (bt * betaCf(b, a, 1 - x)) / b));
}
export function studentTCdf(t, df) {
    const x = df / (df + t * t);
    const ib = 0.5 * betaInc(x, df / 2, 0.5);
    return t >= 0 ? 1 - ib : ib;
}
export function studentTPdf(t, df) {
    return (Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2)) /
        (Math.sqrt(df * Math.PI) * Math.pow(1 + (t * t) / df, (df + 1) / 2)));
}
export function chiSquareCdf(x, df) {
    return x <= 0 ? 0 : gammaP(df / 2, x / 2);
}
export function chiSquarePdf(x, df) {
    if (x <= 0)
        return 0;
    const k2 = df / 2;
    return Math.exp((k2 - 1) * Math.log(x) - x / 2 - k2 * Math.LN2 - logGamma(k2));
}
export function fDistCdf(x, d1, d2) {
    if (x <= 0)
        return 0;
    return betaInc((d1 * x) / (d1 * x + d2), d1 / 2, d2 / 2);
}
export function fDistPdf(x, d1, d2) {
    if (x <= 0)
        return 0;
    const logNum = (d1 / 2) * Math.log(d1) + (d2 / 2) * Math.log(d2) + (d1 / 2 - 1) * Math.log(x);
    const logDen = logGamma(d1 / 2) + logGamma(d2 / 2) - logGamma((d1 + d2) / 2) + ((d1 + d2) / 2) * Math.log(d1 * x + d2);
    return Math.exp(logNum - logDen);
}
export function bisectQuantile(cdfFn, p, loInit, hiInit) {
    if (p <= 0)
        return loInit;
    if (p >= 1)
        return hiInit;
    let lo = loInit;
    let hi = hiInit;
    while (hiInit === Infinity || !Number.isFinite(hi)) {
        hi = 10;
        while (cdfFn(hi) < p)
            hi *= 2;
        break;
    }
    while (loInit === -Infinity || !Number.isFinite(lo)) {
        lo = -10;
        while (cdfFn(lo) > p)
            lo *= 2;
        break;
    }
    for (let i = 0; i < 80; i += 1) {
        const mid = 0.5 * (lo + hi);
        if (cdfFn(mid) < p)
            lo = mid;
        else
            hi = mid;
    }
    return 0.5 * (lo + hi);
}
/** Solve A * x = b via Gaussian elimination with partial pivoting. */
export function solveLinearSystem(A, b) {
    const n = A.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col += 1) {
        let pivot = col;
        let maxV = Math.abs(M[col][col]);
        for (let r = col + 1; r < n; r += 1) {
            if (Math.abs(M[r][col]) > maxV) {
                maxV = Math.abs(M[r][col]);
                pivot = r;
            }
        }
        if (maxV < 1e-14) {
            throw new Error('Singular matrix in linear system.');
        }
        if (pivot !== col) {
            const tmp = M[col];
            M[col] = M[pivot];
            M[pivot] = tmp;
        }
        const diag = M[col][col];
        for (let j = col; j <= n; j += 1)
            M[col][j] = M[col][j] / diag;
        for (let r = 0; r < n; r += 1) {
            if (r === col)
                continue;
            const factor = M[r][col];
            for (let j = col; j <= n; j += 1) {
                M[r][j] = M[r][j] - factor * M[col][j];
            }
        }
    }
    return M.map((row) => row[n]);
}
