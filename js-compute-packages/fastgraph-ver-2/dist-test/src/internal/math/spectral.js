/**
 * Compute all eigenvalues of a real symmetric matrix using the Jacobi rotation method.
 * Pure TypeScript, zero-dependency, accurate to ~1e-12.
 */
export function symmetricEigenvalues(matrix) {
    const n = matrix.length;
    if (n === 0)
        return [];
    if (n === 1)
        return [cleanZero(matrix[0][0])];
    const a = matrix.map((row) => [...row]);
    const maxIter = 100 * n * n;
    for (let iter = 0; iter < maxIter; iter += 1) {
        let p = 0;
        let q = 1;
        let maxOff = 0;
        for (let i = 0; i < n; i += 1) {
            for (let j = i + 1; j < n; j += 1) {
                const val = Math.abs(a[i][j]);
                if (val > maxOff) {
                    maxOff = val;
                    p = i;
                    q = j;
                }
            }
        }
        if (maxOff < 1e-12)
            break;
        const app = a[p][p];
        const aqq = a[q][q];
        const apq = a[p][q];
        const tau = (aqq - app) / (2 * apq);
        const t = tau >= 0 ? 1 / (tau + Math.sqrt(1 + tau * tau)) : -1 / (-tau + Math.sqrt(1 + tau * tau));
        const c = 1 / Math.sqrt(1 + t * t);
        const s = t * c;
        a[p][p] = app - t * apq;
        a[q][q] = aqq + t * apq;
        a[p][q] = 0;
        a[q][p] = 0;
        for (let r = 0; r < n; r += 1) {
            if (r === p || r === q)
                continue;
            const arp = a[r][p];
            const arq = a[r][q];
            a[r][p] = c * arp - s * arq;
            a[p][r] = a[r][p];
            a[r][q] = s * arp + c * arq;
            a[q][r] = a[r][q];
        }
    }
    return Array.from({ length: n }, (_, i) => cleanZero(a[i][i]));
}
function cleanZero(x) {
    const rounded = Math.round(x * 1e10) / 1e10;
    return Object.is(rounded, -0) ? 0 : rounded;
}
/**
 * Exact Cheeger constant (edge expansion) h(G) = min_{1 <= |S| <= n/2} |E(S, V\S)| / |S|
 * for n <= 20.
 */
export function computeCheegerConstant(n, adjMat) {
    if (n <= 1 || n > 20)
        return null;
    const maxS = Math.floor(n / 2);
    let best = Infinity;
    const totalMasks = 1 << n;
    for (let mask = 1; mask < totalMasks; mask += 1) {
        let pop = 0;
        for (let i = 0; i < n; i += 1) {
            if ((mask & (1 << i)) !== 0)
                pop += 1;
        }
        if (pop === 0 || pop > maxS)
            continue;
        let cut = 0;
        for (let i = 0; i < n; i += 1) {
            if ((mask & (1 << i)) === 0)
                continue;
            for (let j = 0; j < n; j += 1) {
                if ((mask & (1 << j)) === 0) {
                    cut += adjMat[i][j];
                }
            }
        }
        const ratio = cut / pop;
        if (ratio < best)
            best = ratio;
    }
    return Number.isFinite(best) ? cleanZero(best) : null;
}
/**
 * Exact Graph Isomorphism & Automorphism solver using degree-refined backtracking.
 */
export function solveIsomorphismInternal(gA, gB, countAutomorphisms) {
    const n = gA.vertices.length;
    if (n !== gB.vertices.length || gA.edges.length !== gB.edges.length || gA.directed !== gB.directed) {
        return {
            isomorphic: false,
            mapping: null,
            automorphismCount: countAutomorphisms ? 0 : null,
            isVertexTransitive: countAutomorphisms ? false : null,
        };
    }
    if (n === 0) {
        return {
            isomorphic: true,
            mapping: {},
            automorphismCount: countAutomorphisms ? 1 : null,
            isVertexTransitive: countAutomorphisms ? true : null,
        };
    }
    const idxA = new Map();
    const idxB = new Map();
    gA.vertices.forEach((v, i) => idxA.set(v, i));
    gB.vertices.forEach((v, i) => idxB.set(v, i));
    const buildAdjCount = (g, idx) => {
        const mat = Array.from({ length: n }, () => new Array(n).fill(0));
        for (const e of g.edges) {
            const u = idx.get(e.from);
            const v = idx.get(e.to);
            if (u === undefined || v === undefined)
                continue;
            mat[u][v] = mat[u][v] + 1;
            if (!g.directed && u !== v) {
                mat[v][u] = mat[v][u] + 1;
            }
        }
        return mat;
    };
    const matA = buildAdjCount(gA, idxA);
    const matB = buildAdjCount(gB, idxB);
    const degSig = (mat, i) => {
        let outD = 0;
        let inD = 0;
        for (let j = 0; j < n; j += 1) {
            outD += mat[i][j];
            inD += mat[j][i];
        }
        return `${outD}:${inD}:${mat[i][i]}`;
    };
    const sigA = Array.from({ length: n }, (_, i) => degSig(matA, i));
    const sigB = Array.from({ length: n }, (_, i) => degSig(matB, i));
    // Quick signature multiset check
    const sortedSigA = [...sigA].sort();
    const sortedSigB = [...sigB].sort();
    for (let i = 0; i < n; i += 1) {
        if (sortedSigA[i] !== sortedSigB[i]) {
            return {
                isomorphic: false,
                mapping: null,
                automorphismCount: countAutomorphisms ? 0 : null,
                isVertexTransitive: countAutomorphisms ? false : null,
            };
        }
    }
    // Order vertices of A by rarest signature first for fast pruning
    const sigFreq = new Map();
    for (const s of sigA)
        sigFreq.set(s, (sigFreq.get(s) ?? 0) + 1);
    const orderA = Array.from({ length: n }, (_, i) => i).sort((u, v) => (sigFreq.get(sigA[u]) ?? 0) - (sigFreq.get(sigA[v]) ?? 0));
    const candidatesB = Array.from({ length: n }, (_, u) => {
        const res = [];
        for (let v = 0; v < n; v += 1) {
            if (sigA[u] === sigB[v])
                res.push(v);
        }
        return res;
    });
    const mapAB = new Int32Array(n).fill(-1);
    const usedB = new Uint8Array(n);
    let firstMapping = null;
    let totalCount = 0;
    const zeroOrbit = new Set();
    const backtrack = (pos) => {
        if (pos === n) {
            if (firstMapping === null) {
                const rec = {};
                for (let i = 0; i < n; i += 1) {
                    rec[gA.vertices[i]] = gB.vertices[mapAB[i]];
                }
                firstMapping = rec;
            }
            totalCount += 1;
            zeroOrbit.add(mapAB[0]);
            return !countAutomorphisms;
        }
        const u = orderA[pos];
        for (const v of candidatesB[u]) {
            if (usedB[v])
                continue;
            let ok = true;
            for (let p = 0; p < pos; p += 1) {
                const u2 = orderA[p];
                const v2 = mapAB[u2];
                if (matA[u][u2] !== matB[v][v2] || matA[u2][u] !== matB[v2][v]) {
                    ok = false;
                    break;
                }
            }
            if (!ok)
                continue;
            mapAB[u] = v;
            usedB[v] = 1;
            const stop = backtrack(pos + 1);
            usedB[v] = 0;
            mapAB[u] = -1;
            if (stop)
                return true;
        }
        return false;
    };
    backtrack(0);
    return {
        isomorphic: firstMapping !== null,
        mapping: firstMapping,
        automorphismCount: countAutomorphisms ? totalCount : null,
        isVertexTransitive: countAutomorphisms ? zeroOrbit.size === n : null,
    };
}
