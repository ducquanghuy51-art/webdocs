import { FastGraphError, FASTGRAPH_ERROR_CODES } from '../errors/index.js';
import { LinkCutTree } from '../internal/math/decompositions.js';
import { computePlanarDual } from '../internal/math/planarity.js';
export { LinkCutTree };
import { ratAdd, ratCompare, ratDiv, ratMul, ratNormalize, ratParse, ratSub, ratToNumber, ratToString, } from '../internal/math/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import { assertPlainObject, enforceLimit, rejectUnknownKeys, validateEntityKind, validateFinite, validateId, } from '../internal/validation/index.js';
/** Reserved keywords disallowed as entity identifiers. */
export const RESERVED_KEYWORDS = Object.freeze([
    'null',
    'undefined',
    'true',
    'false',
    'NaN',
    'Infinity',
    'complete',
    'cycle',
    'path',
    'wheel',
    'star',
    'grid',
    'bipartite',
    'graph',
    'point-set',
    'lattice-polygon',
    'all',
    'none',
    '__proto__',
    'constructor',
    'prototype',
]);
/** Disjoint-set (Union-Find) data structure with path compression and union by rank. */
export class DisjointSet {
    #parent = new Map();
    #rank = new Map();
    #size = new Map();
    #count = 0;
    constructor(items) {
        if (items) {
            for (const item of items) {
                this.makeSet(item);
            }
        }
    }
    makeSet(x) {
        if (this.#parent.has(x))
            return false;
        this.#parent.set(x, x);
        this.#rank.set(x, 0);
        this.#size.set(x, 1);
        this.#count += 1;
        return true;
    }
    find(x) {
        if (!this.#parent.has(x)) {
            this.makeSet(x);
            return x;
        }
        let root = x;
        while (true) {
            const p = this.#parent.get(root);
            if (p === undefined || p === root)
                break;
            root = p;
        }
        let curr = x;
        while (curr !== root) {
            const next = this.#parent.get(curr);
            this.#parent.set(curr, root);
            if (next === undefined)
                break;
            curr = next;
        }
        return root;
    }
    union(a, b) {
        const ra = this.find(a);
        const rb = this.find(b);
        if (ra === rb)
            return false;
        const rankA = this.#rank.get(ra) ?? 0;
        const rankB = this.#rank.get(rb) ?? 0;
        const sizeA = this.#size.get(ra) ?? 1;
        const sizeB = this.#size.get(rb) ?? 1;
        if (rankA < rankB) {
            this.#parent.set(ra, rb);
            this.#size.set(rb, sizeA + sizeB);
        }
        else if (rankA > rankB) {
            this.#parent.set(rb, ra);
            this.#size.set(ra, sizeA + sizeB);
        }
        else {
            this.#parent.set(rb, ra);
            this.#rank.set(ra, rankA + 1);
            this.#size.set(ra, sizeA + sizeB);
        }
        this.#count -= 1;
        return true;
    }
    connected(a, b) {
        return this.find(a) === this.find(b);
    }
    size(x) {
        if (!this.#parent.has(x))
            return 0;
        return this.#size.get(this.find(x)) ?? 1;
    }
    get count() {
        return this.#count;
    }
    groups() {
        const map = new Map();
        for (const key of this.#parent.keys()) {
            const root = this.find(key);
            let bucket = map.get(root);
            if (!bucket) {
                bucket = [];
                map.set(root, bucket);
            }
            bucket.push(key);
        }
        return deepFreeze([...map.values()]);
    }
}
/** Binary min-heap priority queue with custom comparator. */
export class MinHeap {
    #heap = [];
    #compare;
    constructor(compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)) {
        this.#compare = compare;
    }
    get size() {
        return this.#heap.length;
    }
    isEmpty() {
        return this.#heap.length === 0;
    }
    peek() {
        return this.#heap[0];
    }
    push(item) {
        this.#heap.push(item);
        this.#siftUp(this.#heap.length - 1);
    }
    pop() {
        if (this.#heap.length === 0)
            return undefined;
        const top = this.#heap[0];
        const last = this.#heap.pop();
        if (this.#heap.length > 0 && last !== undefined) {
            this.#heap[0] = last;
            this.#siftDown(0);
        }
        return top;
    }
    #siftUp(idx) {
        let i = idx;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            const currItem = this.#heap[i];
            const parentItem = this.#heap[parent];
            if (currItem === undefined || parentItem === undefined)
                break;
            if (this.#compare(currItem, parentItem) >= 0)
                break;
            this.#heap[i] = parentItem;
            this.#heap[parent] = currItem;
            i = parent;
        }
    }
    #siftDown(idx) {
        let i = idx;
        const n = this.#heap.length;
        while (true) {
            const left = 2 * i + 1;
            const right = left + 1;
            let smallest = i;
            const smallestItem = this.#heap[smallest];
            const leftItem = this.#heap[left];
            const rightItem = this.#heap[right];
            if (left < n && leftItem !== undefined && smallestItem !== undefined) {
                if (this.#compare(leftItem, smallestItem) < 0) {
                    smallest = left;
                }
            }
            const bestItem = this.#heap[smallest];
            if (right < n && rightItem !== undefined && bestItem !== undefined) {
                if (this.#compare(rightItem, bestItem) < 0) {
                    smallest = right;
                }
            }
            if (smallest === i)
                break;
            const curr = this.#heap[i];
            const swap = this.#heap[smallest];
            if (curr === undefined || swap === undefined)
                break;
            this.#heap[i] = swap;
            this.#heap[smallest] = curr;
            i = smallest;
        }
    }
}
/** Deterministic Lehmer MINSTD PRNG (multiplier 48271, modulus 2^31 - 1). */
export class MinstdPrng {
    static MODULUS = 2147483647;
    static MULTIPLIER = 48271;
    #state;
    constructor(seed = 1) {
        const s = validateFinite(seed, 'MinstdPrng', 'seed');
        const intSeed = Math.trunc(Math.abs(s)) % MinstdPrng.MODULUS;
        this.#state = intSeed === 0 ? 1 : intSeed;
    }
    get seed() {
        return this.#state;
    }
    nextInt() {
        this.#state = (this.#state * MinstdPrng.MULTIPLIER) % MinstdPrng.MODULUS;
        return this.#state;
    }
    next() {
        return (this.nextInt() - 1) / (MinstdPrng.MODULUS - 1);
    }
    nextRange(min, max) {
        const lo = validateFinite(min, 'MinstdPrng.nextRange', 'min');
        const hi = validateFinite(max, 'MinstdPrng.nextRange', 'max');
        if (lo >= hi) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'MinstdPrng.nextRange', `Expected min < max, received [${lo}, ${hi}].`);
        }
        return lo + this.next() * (hi - lo);
    }
    nextIntRange(min, max) {
        const lo = Math.ceil(validateFinite(min, 'MinstdPrng.nextIntRange', 'min'));
        const hi = Math.floor(validateFinite(max, 'MinstdPrng.nextIntRange', 'max'));
        if (lo > hi) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'MinstdPrng.nextIntRange', `Expected min <= max, received [${lo}, ${hi}].`);
        }
        return lo + (this.nextInt() % (hi - lo + 1));
    }
    shuffle(items) {
        const arr = [...items];
        for (let i = arr.length - 1; i > 0; i -= 1) {
            const j = this.nextInt() % (i + 1);
            const a = arr[i];
            const b = arr[j];
            if (a !== undefined && b !== undefined) {
                arr[i] = b;
                arr[j] = a;
            }
        }
        return Object.freeze(arr);
    }
}
/* ============================================================================
 * Internal Graph Builder Helpers
 * ========================================================================== */
function buildGraphEntity(id, directed, verticesInput, edgesInput, positions, meta) {
    const vertexSet = new Set();
    const vertices = [];
    for (let i = 0; i < verticesInput.length; i += 1) {
        const v = verticesInput[i];
        if (v !== undefined && !vertexSet.has(v)) {
            vertexSet.add(v);
            vertices.push(v);
        }
    }
    const adjacencyMap = new Map();
    for (const v of vertices) {
        adjacencyMap.set(v, []);
    }
    let weighted = false;
    for (let i = 0; i < edgesInput.length; i += 1) {
        const e = edgesInput[i];
        if (!e)
            continue;
        if (e.weight !== 1)
            weighted = true;
        if (!vertexSet.has(e.from)) {
            vertexSet.add(e.from);
            vertices.push(e.from);
            adjacencyMap.set(e.from, []);
        }
        if (!vertexSet.has(e.to)) {
            vertexSet.add(e.to);
            vertices.push(e.to);
            adjacencyMap.set(e.to, []);
        }
        adjacencyMap.get(e.from).push(e);
        if (!e.directed && e.from !== e.to) {
            adjacencyMap.get(e.to).push(e);
        }
    }
    const adjacency = {};
    for (const v of vertices) {
        adjacency[v] = adjacencyMap.get(v) ?? [];
    }
    const base = {
        kind: 'graph',
        id,
        directed,
        weighted,
        vertices,
        edges: edgesInput,
        adjacency,
    };
    if (positions !== undefined) {
        base['positions'] = positions;
    }
    if (meta !== undefined) {
        base['meta'] = meta;
    }
    return deepFreeze(base);
}
function parseDslEdgeToken(token, index, defaultDirected, operation) {
    const trimmed = token.trim();
    const match = /^([A-Za-z0-9_.-]+)\s*(--|->)\s*([A-Za-z0-9_.-]+)(?:\s*\/\s*([+-]?\d+(?:\.\d+)?))?$/.exec(trimmed);
    if (!match) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.PARSE_ERROR, operation, `Invalid edge DSL "${trimmed}". Expected "A--B" or "A->B/2".`, { reason: 'invalid-edge-dsl', token: trimmed });
    }
    const from = match[1];
    const arrow = match[2];
    const to = match[3];
    const weightRaw = match[4];
    const weight = weightRaw !== undefined ? Number(weightRaw) : 1;
    if (!Number.isFinite(weight)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.PARSE_ERROR, operation, `Invalid edge weight in "${trimmed}".`);
    }
    const directed = arrow === '->' ? true : defaultDirected ?? false;
    return {
        id: `e${index + 1}`,
        from,
        to,
        weight,
        directed,
    };
}
function parsePreset(preset, operation) {
    const normalizedPreset = preset.trim().toLowerCase() === 'petersen' ? 'petersen:5,2' : preset.trim();
    const parts = normalizedPreset.split(':');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.PARSE_ERROR, operation, `Invalid graph preset "${preset}".`, { reason: 'invalid-preset', preset });
    }
    const kind = parts[0].trim().toLowerCase();
    const argStr = parts[1].trim();
    const nums = argStr.split(',').map((s) => Number(s.trim()));
    if (nums.some((n) => !Number.isInteger(n) || n < 0)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, `Preset "${preset}" arguments must be non-negative integers.`);
    }
    const vertices = [];
    const edges = [];
    let edgeCounter = 0;
    const pushEdge = (from, to) => {
        edgeCounter += 1;
        edges.push({ id: `e${edgeCounter}`, from, to, weight: 1, directed: false });
    };
    switch (kind) {
        case 'complete': {
            const n = nums[0] ?? 0;
            enforceLimit(n, 500, operation, 'complete:n');
            for (let i = 1; i <= n; i += 1)
                vertices.push(`v${i}`);
            for (let i = 0; i < n; i += 1) {
                for (let j = i + 1; j < n; j += 1) {
                    pushEdge(vertices[i], vertices[j]);
                }
            }
            return { vertices, edges, directed: false };
        }
        case 'cycle': {
            const n = nums[0] ?? 0;
            if (n < 3) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'cycle:n requires n >= 3.');
            }
            enforceLimit(n, 2000, operation, 'cycle:n');
            for (let i = 1; i <= n; i += 1)
                vertices.push(`v${i}`);
            for (let i = 0; i < n; i += 1) {
                pushEdge(vertices[i], vertices[(i + 1) % n]);
            }
            return { vertices, edges, directed: false };
        }
        case 'path': {
            const n = nums[0] ?? 0;
            enforceLimit(n, 2000, operation, 'path:n');
            for (let i = 1; i <= n; i += 1)
                vertices.push(`v${i}`);
            for (let i = 0; i < n - 1; i += 1) {
                pushEdge(vertices[i], vertices[i + 1]);
            }
            return { vertices, edges, directed: false };
        }
        case 'wheel': {
            const n = nums[0] ?? 0;
            if (n < 4) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'wheel:n requires n >= 4.');
            }
            enforceLimit(n, 2000, operation, 'wheel:n');
            vertices.push('c');
            for (let i = 1; i < n; i += 1)
                vertices.push(`v${i}`);
            for (let i = 1; i < n; i += 1) {
                pushEdge('c', `v${i}`);
                pushEdge(`v${i}`, `v${i === n - 1 ? 1 : i + 1}`);
            }
            return { vertices, edges, directed: false };
        }
        case 'star': {
            const n = nums[0] ?? 0;
            if (n < 1) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'star:n requires n >= 1.');
            }
            enforceLimit(n, 2000, operation, 'star:n');
            vertices.push('c');
            for (let i = 1; i < n; i += 1) {
                vertices.push(`v${i}`);
                pushEdge('c', `v${i}`);
            }
            return { vertices, edges, directed: false };
        }
        case 'grid': {
            const r = nums[0] ?? 0;
            const c = nums[1] ?? 0;
            if (r < 1 || c < 1) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'grid:r,c requires r >= 1 and c >= 1.');
            }
            enforceLimit(r * c, 2500, operation, 'grid:r*c');
            for (let i = 0; i < r; i += 1) {
                for (let j = 0; j < c; j += 1) {
                    vertices.push(`r${i}c${j}`);
                }
            }
            for (let i = 0; i < r; i += 1) {
                for (let j = 0; j < c; j += 1) {
                    if (i + 1 < r)
                        pushEdge(`r${i}c${j}`, `r${i + 1}c${j}`);
                    if (j + 1 < c)
                        pushEdge(`r${i}c${j}`, `r${i}c${j + 1}`);
                }
            }
            return { vertices, edges, directed: false };
        }
        case 'bipartite': {
            const m = nums[0] ?? 0;
            const n = nums[1] ?? 0;
            enforceLimit(m + n, 1000, operation, 'bipartite:m+n');
            for (let i = 1; i <= m; i += 1)
                vertices.push(`u${i}`);
            for (let j = 1; j <= n; j += 1)
                vertices.push(`v${j}`);
            for (let i = 1; i <= m; i += 1) {
                for (let j = 1; j <= n; j += 1) {
                    pushEdge(`u${i}`, `v${j}`);
                }
            }
            return { vertices, edges, directed: false };
        }
        case 'hypercube': {
            const n = nums[0] ?? 0;
            if (n < 0 || n > 11) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.LIMIT_EXCEEDED, operation, 'hypercube:n requires 0 <= n <= 11.');
            }
            const total = 1 << n;
            enforceLimit(total, 2500, operation, 'hypercube:n');
            const labelOf = (mask) => n === 0 ? 'b0' : `b${mask.toString(2).padStart(n, '0')}`;
            for (let i = 0; i < total; i += 1) {
                vertices.push(labelOf(i));
            }
            for (let i = 0; i < total; i += 1) {
                for (let bit = 0; bit < n; bit += 1) {
                    if ((i & (1 << bit)) === 0) {
                        pushEdge(labelOf(i), labelOf(i | (1 << bit)));
                    }
                }
            }
            return { vertices, edges, directed: false };
        }
        case 'binary-tree': {
            const n = nums[0] ?? 0;
            if (n < 1) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'binary-tree:n requires n >= 1.');
            }
            enforceLimit(n, 2500, operation, 'binary-tree:n');
            for (let i = 1; i <= n; i += 1)
                vertices.push(`v${i}`);
            for (let i = 2; i <= n; i += 1) {
                const p = Math.floor(i / 2);
                pushEdge(`v${p}`, `v${i}`);
            }
            return { vertices, edges, directed: false };
        }
        case 'kary': {
            const k = nums[0] ?? 0;
            const n = nums[1] ?? 0;
            if (k < 1 || n < 1) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'kary:k,n requires k >= 1 and n >= 1.');
            }
            enforceLimit(n, 2500, operation, 'kary:k,n');
            for (let i = 1; i <= n; i += 1)
                vertices.push(`v${i}`);
            for (let i = 1; i < n; i += 1) {
                const p = Math.floor((i - 1) / k);
                pushEdge(`v${p + 1}`, `v${i + 1}`);
            }
            return { vertices, edges, directed: false };
        }
        case 'petersen': {
            const n = nums[0] ?? 5;
            const k = nums[1] ?? 2;
            if (n < 3 || k < 1 || k >= n / 2) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'petersen:n,k requires n >= 3 and 1 <= k < n / 2.');
            }
            enforceLimit(2 * n, 2500, operation, 'petersen:2n');
            for (let i = 0; i < n; i += 1)
                vertices.push(`u${i}`);
            for (let i = 0; i < n; i += 1)
                vertices.push(`v${i}`);
            for (let i = 0; i < n; i += 1) {
                pushEdge(`u${i}`, `u${(i + 1) % n}`);
                pushEdge(`u${i}`, `v${i}`);
                pushEdge(`v${i}`, `v${(i + k) % n}`);
            }
            return { vertices, edges, directed: false };
        }
        case 'regular': {
            const n = nums[0] ?? 0;
            const k = nums[1] ?? 0;
            if (n < 1 || k < 0 || k >= n || (n * k) % 2 !== 0) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'regular:n,k requires n >= 1, 0 <= k < n, and n * k even.');
            }
            enforceLimit(n, 2000, operation, 'regular:n,k');
            for (let i = 1; i <= n; i += 1)
                vertices.push(`v${i}`);
            const half = Math.floor(k / 2);
            for (let i = 0; i < n; i += 1) {
                for (let d = 1; d <= half; d += 1) {
                    pushEdge(`v${i + 1}`, `v${((i + d) % n) + 1}`);
                }
            }
            if (k % 2 === 1) {
                for (let i = 0; i < n / 2; i += 1) {
                    pushEdge(`v${i + 1}`, `v${i + n / 2 + 1}`);
                }
            }
            return { vertices, edges, directed: false };
        }
        case 'turan': {
            const n = nums[0] ?? 0;
            const r = nums[1] ?? 0;
            if (n < 1 || r < 1) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'turan:n,r requires n >= 1 and r >= 1.');
            }
            enforceLimit(n, 1000, operation, 'turan:n,r');
            const parts = Array.from({ length: Math.min(n, r) }, () => []);
            for (let i = 0; i < n; i += 1) {
                const v = `v${i + 1}`;
                vertices.push(v);
                parts[i % parts.length].push(v);
            }
            for (let a = 0; a < parts.length; a += 1) {
                for (let b = a + 1; b < parts.length; b += 1) {
                    for (const u of parts[a]) {
                        for (const v of parts[b]) {
                            pushEdge(u, v);
                        }
                    }
                }
            }
            return { vertices, edges, directed: false };
        }
        case 'erdos-renyi': {
            const n = nums[0] ?? 0;
            const pPct = nums[1] ?? 50;
            const seed = nums[2] ?? 42;
            if (n < 0 || pPct < 0 || pPct > 100) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'erdos-renyi:n,pPct[,seed] requires n >= 0 and 0 <= pPct <= 100.');
            }
            enforceLimit(n, 500, operation, 'erdos-renyi:n');
            const rng = new MinstdPrng(seed);
            const prob = pPct / 100;
            for (let i = 1; i <= n; i += 1)
                vertices.push(`v${i}`);
            for (let i = 0; i < n; i += 1) {
                for (let j = i + 1; j < n; j += 1) {
                    if (rng.next() < prob) {
                        pushEdge(`v${i + 1}`, `v${j + 1}`);
                    }
                }
            }
            return { vertices, edges, directed: false };
        }
        case 'cayley': {
            const n = nums[0] ?? 0;
            const gens = nums.slice(1);
            if (n < 1 || gens.length === 0) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, operation, 'cayley:n,g1[,g2...] requires n >= 1 and at least one generator.');
            }
            enforceLimit(n, 1000, operation, 'cayley:n');
            for (let i = 0; i < n; i += 1)
                vertices.push(`g${i}`);
            const seen = new Set();
            for (let i = 0; i < n; i += 1) {
                for (const g of gens) {
                    const j = ((i + g) % n + n) % n;
                    if (i === j)
                        continue;
                    const a = Math.min(i, j);
                    const b = Math.max(i, j);
                    const k = `${a}:${b}`;
                    if (!seen.has(k)) {
                        seen.add(k);
                        pushEdge(`g${a}`, `g${b}`);
                    }
                }
            }
            return { vertices, edges, directed: false };
        }
        default:
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.PARSE_ERROR, operation, `Unknown graph preset "${kind}".`, { reason: 'unknown-preset', kind });
    }
}
/* ============================================================================
 * Public Graph Constructors & Transformers
 * ========================================================================== */
/** Create an immutable GraphEntity from edge DSL, preset string, or spec object. */
export function createGraph(id, spec, ctx) {
    const validId = validateId(id, 'createGraph', RESERVED_KEYWORDS);
    let directed = false;
    let vertices = [];
    let edges = [];
    let meta;
    if (typeof spec === 'string') {
        const trimmed = spec.trim();
        if (trimmed.length === 0) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'createGraph', 'Graph specification string cannot be empty.');
        }
        if (trimmed.toLowerCase() === 'petersen' || /^[A-Za-z-]+:\d+(?:,\d+)*$/.test(trimmed)) {
            const preset = parsePreset(trimmed, 'createGraph');
            vertices = preset.vertices;
            edges = preset.edges;
            directed = preset.directed;
        }
        else {
            const tokens = trimmed.split(/[,;\n]+/).map((t) => t.trim()).filter(Boolean);
            for (let i = 0; i < tokens.length; i += 1) {
                const parsed = parseDslEdgeToken(tokens[i], i, undefined, 'createGraph');
                if (parsed.directed)
                    directed = true;
                edges.push(parsed);
            }
        }
    }
    else if (Array.isArray(spec)) {
        for (let i = 0; i < spec.length; i += 1) {
            const item = spec[i];
            if (typeof item === 'string') {
                const parsed = parseDslEdgeToken(item, i, undefined, 'createGraph');
                if (parsed.directed)
                    directed = true;
                edges.push(parsed);
            }
            else {
                assertPlainObject(item, 'createGraph');
                rejectUnknownKeys(item, ['id', 'from', 'to', 'weight', 'directed', 'label'], 'createGraph');
                const edgeObj = item;
                const w = edgeObj.weight !== undefined ? validateFinite(edgeObj.weight, 'createGraph', 'weight') : 1;
                const d = edgeObj.directed ?? false;
                if (d)
                    directed = true;
                edges.push({
                    id: edgeObj.id ?? `e${i + 1}`,
                    from: String(edgeObj.from),
                    to: String(edgeObj.to),
                    weight: w,
                    directed: d,
                    ...(edgeObj.label !== undefined ? { label: edgeObj.label } : {}),
                });
            }
        }
    }
    else {
        assertPlainObject(spec, 'createGraph');
        rejectUnknownKeys(spec, ['directed', 'weighted', 'vertices', 'edges', 'preset', 'meta'], 'createGraph');
        const obj = spec;
        meta = obj.meta;
        if (obj.preset !== undefined) {
            const preset = parsePreset(obj.preset, 'createGraph');
            vertices = preset.vertices;
            edges = preset.edges;
            directed = obj.directed ?? preset.directed;
        }
        if (obj.directed !== undefined) {
            directed = obj.directed;
        }
        if (obj.vertices !== undefined) {
            for (const v of obj.vertices) {
                vertices.push(String(v));
            }
        }
        if (obj.edges !== undefined) {
            for (let i = 0; i < obj.edges.length; i += 1) {
                const item = obj.edges[i];
                if (typeof item === 'string') {
                    const parsed = parseDslEdgeToken(item, edges.length, directed, 'createGraph');
                    if (parsed.directed)
                        directed = true;
                    edges.push(parsed);
                }
                else if (item !== undefined) {
                    assertPlainObject(item, 'createGraph');
                    rejectUnknownKeys(item, ['id', 'from', 'to', 'weight', 'directed', 'label'], 'createGraph');
                    const edgeObj = item;
                    const w = edgeObj.weight !== undefined ? validateFinite(edgeObj.weight, 'createGraph', 'weight') : 1;
                    const d = edgeObj.directed ?? directed;
                    if (d)
                        directed = true;
                    edges.push({
                        id: edgeObj.id ?? `e${edges.length + 1}`,
                        from: String(edgeObj.from),
                        to: String(edgeObj.to),
                        weight: w,
                        directed: d,
                        ...(edgeObj.label !== undefined ? { label: edgeObj.label } : {}),
                    });
                }
            }
        }
    }
    const entity = buildGraphEntity(validId, directed, vertices, edges, undefined, meta);
    if (ctx) {
        return ctx.register(entity);
    }
    return entity;
}
function computeDistance(a, b, metric) {
    const dx = Math.abs(a[0] - b[0]);
    const dy = Math.abs(a[1] - b[1]);
    if (metric === 'manhattan')
        return dx + dy;
    if (metric === 'chebyshev')
        return Math.max(dx, dy);
    return Math.hypot(dx, dy);
}
/** Create a geometric GraphEntity from 2D points using a distance metric and connection rule. */
export function createGraphFromPoints(id, points, options = {}, ctx) {
    const validId = validateId(id, 'createGraphFromPoints', RESERVED_KEYWORDS);
    assertPlainObject(options, 'createGraphFromPoints');
    rejectUnknownKeys(options, ['connect', 'k', 'radius', 'directed', 'metric', 'meta'], 'createGraphFromPoints');
    if (!Array.isArray(points) || points.length === 0) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'createGraphFromPoints', 'Expected a non-empty array of points.');
    }
    const metric = options.metric ?? 'euclidean';
    const connect = options.connect ?? 'complete';
    const directed = options.directed ?? false;
    const vertices = [];
    const coords = [];
    const positions = {};
    for (let i = 0; i < points.length; i += 1) {
        const pt = points[i];
        let x;
        let y;
        let label;
        if (Array.isArray(pt)) {
            x = validateFinite(pt[0], 'createGraphFromPoints', `points[${i}][0]`);
            y = validateFinite(pt[1], 'createGraphFromPoints', `points[${i}][1]`);
            label = `P${i + 1}`;
        }
        else {
            const obj = pt;
            x = validateFinite(obj.x, 'createGraphFromPoints', `points[${i}].x`);
            y = validateFinite(obj.y, 'createGraphFromPoints', `points[${i}].y`);
            label = obj.label ?? `P${i + 1}`;
        }
        vertices.push(label);
        const p = [x, y];
        coords.push(p);
        positions[label] = p;
    }
    const edges = [];
    const seenPairs = new Set();
    const addEdge = (i, j) => {
        if (i === j)
            return;
        const key = directed ? `${i}->${j}` : i < j ? `${i}--${j}` : `${j}--${i}`;
        if (seenPairs.has(key))
            return;
        seenPairs.add(key);
        const w = computeDistance(coords[i], coords[j], metric);
        edges.push({
            id: `e${edges.length + 1}`,
            from: vertices[i],
            to: vertices[j],
            weight: w,
            directed,
        });
    };
    if (connect === 'complete') {
        for (let i = 0; i < coords.length; i += 1) {
            for (let j = i + 1; j < coords.length; j += 1) {
                addEdge(i, j);
            }
        }
    }
    else if (connect === 'chain' || connect === 'cycle') {
        for (let i = 0; i < coords.length - 1; i += 1) {
            addEdge(i, i + 1);
        }
        if (connect === 'cycle' && coords.length >= 3) {
            addEdge(coords.length - 1, 0);
        }
    }
    else if (connect === 'knn') {
        const k = Math.max(1, Math.trunc(validateFinite(options.k ?? 2, 'createGraphFromPoints', 'k')));
        for (let i = 0; i < coords.length; i += 1) {
            const dists = [];
            for (let j = 0; j < coords.length; j += 1) {
                if (i !== j)
                    dists.push({ j, d: computeDistance(coords[i], coords[j], metric) });
            }
            dists.sort((a, b) => a.d - b.d || a.j - b.j);
            for (let idx = 0; idx < Math.min(k, dists.length); idx += 1) {
                addEdge(i, dists[idx].j);
            }
        }
    }
    else if (connect === 'radius') {
        const r = validateFinite(options.radius ?? 1, 'createGraphFromPoints', 'radius');
        for (let i = 0; i < coords.length; i += 1) {
            for (let j = i + 1; j < coords.length; j += 1) {
                if (computeDistance(coords[i], coords[j], metric) <= r) {
                    addEdge(i, j);
                }
            }
        }
    }
    const entity = buildGraphEntity(validId, directed, vertices, edges, positions, options.meta);
    if (ctx) {
        return ctx.register(entity);
    }
    return entity;
}
/** Reconstruct the unique labeled tree from a Prüfer sequence. */
export function createGraphFromPrufer(id, code, options = {}, ctx) {
    const validId = validateId(id, 'createGraphFromPrufer', RESERVED_KEYWORDS);
    assertPlainObject(options, 'createGraphFromPrufer');
    rejectUnknownKeys(options, ['zeroIndexed', 'labels', 'meta'], 'createGraphFromPrufer');
    if (!Array.isArray(code)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'createGraphFromPrufer', 'Prüfer code must be an array of integers.');
    }
    const n = code.length + 2;
    const zeroIndexed = options.zeroIndexed ?? false;
    const minVal = zeroIndexed ? 0 : 1;
    const maxVal = zeroIndexed ? n - 1 : n;
    if (options.labels !== undefined && options.labels.length !== n) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'createGraphFromPrufer', `Expected ${n} vertex labels, received ${options.labels.length}.`);
    }
    const normalized = [];
    for (let i = 0; i < code.length; i += 1) {
        const val = code[i];
        if (typeof val !== 'number' || !Number.isInteger(val) || val < minVal || val > maxVal) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'createGraphFromPrufer', `Prüfer code entry at index ${i} must be an integer in [${minVal}, ${maxVal}].`);
        }
        normalized.push(zeroIndexed ? val : val - 1);
    }
    const degree = new Array(n).fill(1);
    for (const v of normalized) {
        degree[v] = (degree[v] ?? 1) + 1;
    }
    const labels = options.labels
        ? [...options.labels]
        : Array.from({ length: n }, (_, i) => String(zeroIndexed ? i : i + 1));
    const edges = [];
    for (const v of normalized) {
        let leaf = -1;
        for (let i = 0; i < n; i += 1) {
            if (degree[i] === 1) {
                leaf = i;
                break;
            }
        }
        if (leaf === -1)
            break;
        degree[leaf] = (degree[leaf] ?? 1) - 1;
        degree[v] = (degree[v] ?? 1) - 1;
        edges.push({
            id: `e${edges.length + 1}`,
            from: labels[leaf],
            to: labels[v],
            weight: 1,
            directed: false,
        });
    }
    const remaining = [];
    for (let i = 0; i < n; i += 1) {
        if (degree[i] === 1)
            remaining.push(i);
    }
    if (remaining.length === 2) {
        edges.push({
            id: `e${edges.length + 1}`,
            from: labels[remaining[0]],
            to: labels[remaining[1]],
            weight: 1,
            directed: false,
        });
    }
    const entity = buildGraphEntity(validId, false, labels, edges, undefined, options.meta);
    if (ctx) {
        return ctx.register(entity);
    }
    return entity;
}
/** Convert an undirected labeled tree into its unique Prüfer sequence. */
export function toPruferCode(graph) {
    validateEntityKind(graph, ['graph'], 'toPruferCode');
    if (graph.directed) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'toPruferCode', 'Prüfer encoding requires an undirected tree.');
    }
    const n = graph.vertices.length;
    if (n < 2 || graph.edges.length !== n - 1) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'toPruferCode', `Graph must be a tree with n >= 2 vertices and n - 1 edges (got ${n} vertices, ${graph.edges.length} edges).`);
    }
    const sortedLabels = [...graph.vertices].sort((a, b) => {
        const na = Number(a);
        const nb = Number(b);
        if (Number.isInteger(na) && Number.isInteger(nb) && String(na) === a && String(nb) === b) {
            return na - nb;
        }
        return a.localeCompare(b);
    });
    const labelToIdx = new Map();
    sortedLabels.forEach((lbl, idx) => labelToIdx.set(lbl, idx));
    const adj = Array.from({ length: n }, () => new Set());
    const dsu = new DisjointSet(Array.from({ length: n }, (_, i) => i));
    for (const e of graph.edges) {
        const u = labelToIdx.get(e.from);
        const v = labelToIdx.get(e.to);
        if (u === undefined || v === undefined || u === v) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'toPruferCode', 'Tree cannot contain self-loops.');
        }
        if (!dsu.union(u, v)) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'toPruferCode', 'Graph contains a cycle.');
        }
        adj[u].add(v);
        adj[v].add(u);
    }
    if (dsu.count !== 1) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'toPruferCode', 'Graph is disconnected.');
    }
    const allNumeric1Based = sortedLabels.every((lbl, idx) => lbl === String(idx + 1));
    const allNumeric0Based = sortedLabels.every((lbl, idx) => lbl === String(idx));
    const toOutputNum = (idx) => (allNumeric0Based ? idx : idx + 1);
    void allNumeric1Based;
    const code = [];
    const removed = new Array(n).fill(false);
    for (let step = 0; step < n - 2; step += 1) {
        let leaf = -1;
        for (let i = 0; i < n; i += 1) {
            if (!removed[i] && adj[i].size === 1) {
                leaf = i;
                break;
            }
        }
        if (leaf === -1) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.COMPUTATION_FAILED, 'toPruferCode', 'Failed to find leaf.');
        }
        const neighbor = adj[leaf].values().next().value;
        removed[leaf] = true;
        adj[leaf].clear();
        adj[neighbor].delete(leaf);
        code.push(toOutputNum(neighbor));
    }
    return deepFreeze({
        kind: 'prufer-code',
        graphId: graph.id,
        code,
        labels: sortedLabels,
    });
}
/** Apply a structural transformation to a GraphEntity and return a new immutable GraphEntity. */
export function transformGraph(id, graph, op, options = {}, ctx) {
    const validId = validateId(id, 'transformGraph', RESERVED_KEYWORDS);
    validateEntityKind(graph, ['graph'], 'transformGraph');
    assertPlainObject(options, 'transformGraph');
    rejectUnknownKeys(options, ['vertices', 'u', 'v', 'mergedId', 'vertex', 'edge', 'edgeId', 'weight', 'directed', 'label', 'times', 'meta'], 'transformGraph');
    let directed = graph.directed;
    let vertices = [...graph.vertices];
    let edges = [];
    switch (op) {
        case 'complement': {
            const existing = new Set();
            for (const e of graph.edges) {
                existing.add(`${e.from}->${e.to}`);
                if (!graph.directed)
                    existing.add(`${e.to}->${e.from}`);
            }
            for (let i = 0; i < vertices.length; i += 1) {
                for (let j = graph.directed ? 0 : i + 1; j < vertices.length; j += 1) {
                    if (i === j)
                        continue;
                    const a = vertices[i];
                    const b = vertices[j];
                    if (!existing.has(`${a}->${b}`)) {
                        edges.push({ id: `e${edges.length + 1}`, from: a, to: b, weight: 1, directed: graph.directed });
                    }
                }
            }
            break;
        }
        case 'transpose':
        case 'reverse': {
            edges = graph.edges.map((e, i) => ({
                id: e.id ?? `e${i + 1}`,
                from: e.to,
                to: e.from,
                weight: e.weight,
                directed: e.directed,
                ...(e.label !== undefined ? { label: e.label } : {}),
            }));
            break;
        }
        case 'undirected': {
            directed = false;
            const seen = new Set();
            for (const e of graph.edges) {
                const key = e.from < e.to ? `${e.from}--${e.to}` : `${e.to}--${e.from}`;
                if (!seen.has(key)) {
                    seen.add(key);
                    edges.push({ ...e, directed: false });
                }
            }
            break;
        }
        case 'directed': {
            directed = true;
            for (const e of graph.edges) {
                edges.push({ id: `e${edges.length + 1}`, from: e.from, to: e.to, weight: e.weight, directed: true });
                if (!e.directed && e.from !== e.to) {
                    edges.push({ id: `e${edges.length + 1}`, from: e.to, to: e.from, weight: e.weight, directed: true });
                }
            }
            break;
        }
        case 'unweighted': {
            edges = graph.edges.map((e) => ({ ...e, weight: 1 }));
            break;
        }
        case 'subgraph': {
            const keep = new Set(options.vertices ?? []);
            vertices = vertices.filter((v) => keep.has(v));
            edges = graph.edges.filter((e) => keep.has(e.from) && keep.has(e.to));
            break;
        }
        case 'line': {
            directed = false;
            vertices = graph.edges.map((e) => e.id);
            for (let i = 0; i < graph.edges.length; i += 1) {
                for (let j = i + 1; j < graph.edges.length; j += 1) {
                    const ei = graph.edges[i];
                    const ej = graph.edges[j];
                    const share = ei.from === ej.from || ei.from === ej.to || ei.to === ej.from || ei.to === ej.to;
                    if (share) {
                        edges.push({ id: `e${edges.length + 1}`, from: ei.id, to: ej.id, weight: 1, directed: false });
                    }
                }
            }
            break;
        }
        case 'contract': {
            const u = options.u;
            const v = options.v;
            if (!u || !v || !graph.vertices.includes(u) || !graph.vertices.includes(v)) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'transformGraph', 'Contract operation requires valid existing vertices "u" and "v".');
            }
            const merged = options.mergedId ?? `${u}_${v}`;
            vertices = vertices.filter((x) => x !== u && x !== v);
            if (!vertices.includes(merged))
                vertices.push(merged);
            const mapV = (x) => (x === u || x === v ? merged : x);
            const seen = new Set();
            for (const e of graph.edges) {
                const nf = mapV(e.from);
                const nt = mapV(e.to);
                if (nf === nt)
                    continue;
                const key = directed ? `${nf}->${nt}` : nf < nt ? `${nf}--${nt}` : `${nt}--${nf}`;
                if (!seen.has(key)) {
                    seen.add(key);
                    edges.push({ id: `e${edges.length + 1}`, from: nf, to: nt, weight: e.weight, directed });
                }
            }
            break;
        }
        case 'simplify': {
            const seen = new Set();
            for (const e of graph.edges) {
                if (e.from === e.to)
                    continue;
                const key = directed ? `${e.from}->${e.to}` : e.from < e.to ? `${e.from}--${e.to}` : `${e.to}--${e.from}`;
                if (!seen.has(key)) {
                    seen.add(key);
                    edges.push(e);
                }
            }
            break;
        }
        case 'add-vertex': {
            const targetV = options.vertex ?? options.u;
            if (!targetV || targetV.trim() === '') {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'transformGraph', 'Operation "add-vertex" requires a non-empty "vertex" (or "u") string.');
            }
            if (!vertices.includes(targetV)) {
                vertices.push(targetV);
            }
            edges = [...graph.edges];
            break;
        }
        case 'remove-vertex': {
            const targetV = options.vertex ?? options.u;
            if (!targetV || !vertices.includes(targetV)) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'transformGraph', `Vertex "${String(targetV)}" not found in graph "${graph.id}".`);
            }
            vertices = vertices.filter((v) => v !== targetV);
            edges = graph.edges.filter((e) => e.from !== targetV && e.to !== targetV);
            break;
        }
        case 'add-edge': {
            const edgeSpec = options.edge;
            const from = edgeSpec?.from ?? options.u;
            const to = edgeSpec?.to ?? options.v;
            if (!from || !to) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'transformGraph', 'Operation "add-edge" requires "edge" or both "u" and "v".');
            }
            if (!vertices.includes(from))
                vertices.push(from);
            if (!vertices.includes(to))
                vertices.push(to);
            const weight = edgeSpec?.weight ?? options.weight ?? 1;
            if (!Number.isFinite(weight)) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'transformGraph', 'Edge weight must be a finite number.');
            }
            const edgeDirected = edgeSpec?.directed ?? options.directed ?? directed;
            const edgeLabel = edgeSpec?.label ?? options.label;
            const edgeId = edgeSpec?.id ?? options.edgeId ?? `e${graph.edges.length + 1}`;
            edges = [
                ...graph.edges,
                {
                    id: edgeId,
                    from,
                    to,
                    weight,
                    directed: edgeDirected,
                    ...(edgeLabel !== undefined ? { label: edgeLabel } : {}),
                },
            ];
            break;
        }
        case 'remove-edge': {
            if (options.edgeId !== undefined) {
                const before = graph.edges.length;
                edges = graph.edges.filter((e) => e.id !== options.edgeId);
                if (edges.length === before) {
                    throw new FastGraphError(FASTGRAPH_ERROR_CODES.NOT_FOUND, 'transformGraph', `Edge "${options.edgeId}" not found in graph "${graph.id}".`);
                }
            }
            else if (options.u && options.v) {
                const u = options.u;
                const v = options.v;
                edges = graph.edges.filter((e) => {
                    if (e.from === u && e.to === v)
                        return false;
                    if (!directed && e.from === v && e.to === u)
                        return false;
                    return true;
                });
            }
            else {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'transformGraph', 'Operation "remove-edge" requires "edgeId" or both "u" and "v".');
            }
            break;
        }
        case 'dual': {
            const dual = computePlanarDual(graph.vertices, graph.edges);
            if (!dual.planar) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.COMPUTATION_FAILED, 'transformGraph', `Graph "${graph.id}" is non-planar; dual graph does not exist.`);
            }
            directed = false;
            vertices = dual.dualVertices;
            edges = dual.dualEdges.map((de, idx) => ({
                id: `d${idx + 1}`,
                from: de.from,
                to: de.to,
                weight: de.weight,
                directed: false,
            }));
            break;
        }
        case 'subdivide': {
            const times = options.times ?? 1;
            if (!Number.isInteger(times) || times < 1 || times > 100) {
                throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'transformGraph', 'Operation "subdivide" requires integer "times" in [1, 100].');
            }
            const targetEdgeId = options.edgeId;
            let subCounter = 1;
            for (const e of graph.edges) {
                if (targetEdgeId !== undefined && e.id !== targetEdgeId) {
                    edges.push(e);
                    continue;
                }
                let prev = e.from;
                for (let t = 0; t < times; t += 1) {
                    const sv = `s${subCounter++}`;
                    vertices.push(sv);
                    edges.push({
                        id: `e${edges.length + 1}`,
                        from: prev,
                        to: sv,
                        weight: e.weight,
                        directed: e.directed,
                    });
                    prev = sv;
                }
                edges.push({
                    id: `e${edges.length + 1}`,
                    from: prev,
                    to: e.to,
                    weight: e.weight,
                    directed: e.directed,
                });
            }
            break;
        }
        default:
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_OPTION, 'transformGraph', `Unsupported transform operation "${String(op)}".`);
    }
    const entity = buildGraphEntity(validId, directed, vertices, edges, undefined, options.meta);
    if (ctx) {
        return ctx.register(entity);
    }
    return entity;
}
/* ============================================================================
 * Exact Rational Math, Determinant, Cyclotomic & Property Utilities
 * ========================================================================== */
function gcdBig(a, b) {
    let x = a < 0n ? -a : a;
    let y = b < 0n ? -b : b;
    while (y !== 0n) {
        const t = x % y;
        x = y;
        y = t;
    }
    return x === 0n ? 1n : x;
}
/** Exact rational arithmetic namespace wrapping BigRat primitives. */
export const BigRatMath = Object.freeze({
    zero: ratNormalize(0n, 1n),
    one: ratNormalize(1n, 1n),
    parse: ratParse,
    normalize: ratNormalize,
    add: ratAdd,
    sub: ratSub,
    mul: ratMul,
    div: ratDiv,
    neg: (r) => ratNormalize(-r.num, r.den),
    abs: (r) => ratNormalize(r.num < 0n ? -r.num : r.num, r.den),
    compare: ratCompare,
    equals: (a, b) => ratCompare(a, b) === 0,
    toNumber: ratToNumber,
    toString: ratToString,
    pow: (r, exp) => {
        if (!Number.isInteger(exp)) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'BigRatMath.pow', 'Exponent must be an integer.');
        }
        if (exp === 0)
            return ratNormalize(1n, 1n);
        const e = BigInt(Math.abs(exp));
        const num = r.num ** e;
        const den = r.den ** e;
        return exp < 0 ? ratNormalize(den, num) : ratNormalize(num, den);
    },
    gcd: (a, b) => gcdBig(a, b),
    lcm: (a, b) => {
        if (a === 0n || b === 0n)
            return 0n;
        const absA = a < 0n ? -a : a;
        const absB = b < 0n ? -b : b;
        return (absA / gcdBig(absA, absB)) * absB;
    },
});
/** Compute the exact determinant of a square matrix via rational Gaussian elimination. */
export function computeDeterminant(matrix) {
    if (!Array.isArray(matrix) || matrix.length === 0) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'computeDeterminant', 'Matrix must be a non-empty 2D square array.');
    }
    const n = matrix.length;
    const grid = [];
    for (let i = 0; i < n; i += 1) {
        const row = matrix[i];
        if (!Array.isArray(row) || row.length !== n) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'computeDeterminant', `Matrix must be square (row ${i} has length ${Array.isArray(row) ? row.length : 0}, expected ${n}).`);
        }
        grid.push(row.map((cell) => ratParse(cell)));
    }
    let det = BigRatMath.one;
    for (let col = 0; col < n; col += 1) {
        let pivotRow = -1;
        for (let r = col; r < n; r += 1) {
            if (grid[r][col].num !== 0n) {
                pivotRow = r;
                break;
            }
        }
        if (pivotRow === -1) {
            det = BigRatMath.zero;
            break;
        }
        if (pivotRow !== col) {
            const tmp = grid[col];
            grid[col] = grid[pivotRow];
            grid[pivotRow] = tmp;
            det = BigRatMath.neg(det);
        }
        const pivot = grid[col][col];
        det = BigRatMath.mul(det, pivot);
        for (let r = col + 1; r < n; r += 1) {
            const factor = ratDiv(grid[r][col], pivot);
            if (factor.num === 0n)
                continue;
            for (let c = col; c < n; c += 1) {
                grid[r][c] = ratSub(grid[r][c], ratMul(factor, grid[col][c]));
            }
        }
    }
    return deepFreeze({
        kind: 'determinant',
        size: n,
        exact: det,
        value: ratToNumber(det),
        display: ratToString(det),
    });
}
/** Compute the n-th cyclotomic polynomial Phi_n(x) over exact BigInt coefficients. */
export function computeCyclotomic(n) {
    if (!Number.isInteger(n) || n < 1) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'computeCyclotomic', 'Order n must be a positive integer >= 1.');
    }
    enforceLimit(n, 500, 'computeCyclotomic', 'n');
    // Compute Phi_d(x) recursively by dividing (x^n - 1) by prod_{d | n, d < n} Phi_d(x)
    const memo = new Map();
    const polyDiv = (num, den) => {
        const rem = [...num];
        const degN = rem.length - 1;
        const degD = den.length - 1;
        const q = new Array(Math.max(0, degN - degD + 1)).fill(0n);
        const lead = den[degD];
        for (let k = degN - degD; k >= 0; k -= 1) {
            const coeff = rem[k + degD] / lead;
            q[k] = coeff;
            if (coeff !== 0n) {
                for (let j = 0; j <= degD; j += 1) {
                    rem[k + j] = (rem[k + j] ?? 0n) - coeff * den[j];
                }
            }
        }
        return q;
    };
    const getPhi = (m) => {
        const cached = memo.get(m);
        if (cached)
            return cached;
        const poly = new Array(m + 1).fill(0n);
        poly[0] = -1n;
        poly[m] = 1n;
        let res = poly;
        for (let d = 1; d < m; d += 1) {
            if (m % d === 0) {
                res = polyDiv(res, getPhi(d));
            }
        }
        memo.set(m, res);
        return res;
    };
    const bigCoeffs = getPhi(n);
    const coeffs = bigCoeffs.map((c) => Number(c));
    const terms = [];
    for (let d = bigCoeffs.length - 1; d >= 0; d -= 1) {
        const c = bigCoeffs[d];
        if (c === 0n)
            continue;
        const absC = c < 0n ? -c : c;
        const sign = c < 0n ? '-' : '+';
        const xPart = d === 0 ? '' : d === 1 ? 'x' : `x^${d}`;
        const numPart = absC === 1n && d > 0 ? '' : absC.toString();
        const term = `${numPart}${xPart}`;
        if (terms.length === 0) {
            terms.push(c < 0n ? `-${term}` : term);
        }
        else {
            terms.push(` ${sign} ${term}`);
        }
    }
    return deepFreeze({
        kind: 'cyclotomic',
        n,
        degree: bigCoeffs.length - 1,
        coefficients: coeffs,
        bigCoefficients: bigCoeffs,
        expression: terms.join('') || '0',
    });
}
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
/** Safely read a nested dot-path property from an object or Map. */
export function getValue(target, path, defaultValue) {
    if (typeof path !== 'string' || path.trim().length === 0) {
        return defaultValue;
    }
    const parts = path.split('.');
    let curr = target;
    for (let i = 0; i < parts.length; i += 1) {
        const key = parts[i];
        if (UNSAFE_KEYS.has(key)) {
            throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'getValue', `Access to unsafe property "${key}" is forbidden.`);
        }
        if (curr === null || curr === undefined) {
            return defaultValue;
        }
        if (curr instanceof Map) {
            curr = curr.get(key);
        }
        else if (typeof curr === 'object') {
            if (!Object.prototype.hasOwnProperty.call(curr, key)) {
                return defaultValue;
            }
            curr = curr[key];
        }
        else {
            return defaultValue;
        }
    }
    return curr === undefined ? defaultValue : curr;
}
/** Read an own property from an object, throwing MISSING_FIELD if absent and no defaultValue is given. */
export function readProp(obj, key, defaultValue) {
    if (UNSAFE_KEYS.has(key)) {
        throw new FastGraphError(FASTGRAPH_ERROR_CODES.INVALID_INPUT, 'readProp', `Access to unsafe property "${key}" is forbidden.`);
    }
    if (obj !== null && typeof obj === 'object' && Object.prototype.hasOwnProperty.call(obj, key)) {
        const val = obj[key];
        if (val !== undefined)
            return val;
    }
    if (defaultValue !== undefined) {
        return defaultValue;
    }
    throw new FastGraphError(FASTGRAPH_ERROR_CODES.MISSING_FIELD, 'readProp', `Missing required property "${key}".`, { key });
}
/** Format a property value (number, bigint, BigRat, MathValue, array, boolean) for display. */
export function formatProp(value, options = {}) {
    assertPlainObject(options, 'formatProp');
    rejectUnknownKeys(options, ['precision', 'fallback'], 'formatProp');
    const fallback = options.fallback ?? '—';
    if (value === null || value === undefined)
        return fallback;
    if (typeof value === 'string')
        return value;
    if (typeof value === 'boolean')
        return value ? 'true' : 'false';
    if (typeof value === 'bigint')
        return value.toString();
    if (typeof value === 'number') {
        if (!Number.isFinite(value))
            return String(value);
        if (options.precision !== undefined) {
            return value.toFixed(options.precision);
        }
        return Number.isInteger(value) ? String(value) : String(Number(value.toPrecision(12)));
    }
    if (Array.isArray(value)) {
        return `[${value.map((item) => formatProp(item, options)).join(', ')}]`;
    }
    if (typeof value === 'object') {
        const rec = value;
        if ('num' in rec && 'den' in rec && typeof rec['num'] === 'bigint' && typeof rec['den'] === 'bigint') {
            return ratToString(value);
        }
        if ('display' in rec && typeof rec['display'] === 'string') {
            return value.display;
        }
        return JSON.stringify(value);
    }
    return String(value);
}
