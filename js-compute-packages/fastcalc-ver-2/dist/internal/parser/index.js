import { FastCalcError, FASTCALC_ERROR_CODES } from '../../errors/index.js';
import { deepFreeze } from '../utils/freeze.js';
import { enforceLimit } from '../validation/index.js';
export const MAX_EXPRESSION_LENGTH = 512;
export const MAX_AST_DEPTH = 32;
export function getCallArgs(node) {
    return node.args && node.args.length > 0 ? node.args : [node.arg];
}
export function makeCallNode(name, args) {
    if (args.length <= 1) {
        return { kind: 'call', name, arg: args[0] };
    }
    return { kind: 'call', name, arg: args[args.length - 1], args: [...args] };
}
const CONSTANTS = {
    pi: Math.PI,
    PI: Math.PI,
    e: Math.E,
    E: Math.E,
};
const FUNCTIONS = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    cot: (x) => 1 / Math.tan(x),
    sec: (x) => 1 / Math.cos(x),
    csc: (x) => 1 / Math.sin(x),
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    arccot: (x) => Math.PI / 2 - Math.atan(x),
    acot: (x) => Math.PI / 2 - Math.atan(x),
    exp: Math.exp,
    ln: Math.log,
    log: Math.log10,
    log2: Math.log2,
    sqrt: Math.sqrt,
    cbrt: Math.cbrt,
    abs: Math.abs,
    floor: Math.floor,
    ceil: Math.ceil,
    round: Math.round,
    trunc: Math.trunc,
    frac: (x) => x - Math.floor(x),
    sign: Math.sign,
};
const TWO_ARG_FUNCTIONS = new Set(['logBase']);
function tokenize(input) {
    const tokens = [];
    let i = 0;
    const n = input.length;
    while (i < n) {
        const ch = input[i];
        if (ch === undefined)
            break;
        if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
            i += 1;
            continue;
        }
        if ((ch >= '0' && ch <= '9') || ch === '.') {
            const start = i;
            let hasDot = ch === '.';
            i += 1;
            while (i < n) {
                const c = input[i];
                if (c === undefined)
                    break;
                if (c >= '0' && c <= '9') {
                    i += 1;
                }
                else if (c === '.' && !hasDot) {
                    hasDot = true;
                    i += 1;
                }
                else {
                    break;
                }
            }
            // Scientific notation e.g. 1e-5, 2.5E+3
            if (i < n && (input[i] === 'e' || input[i] === 'E')) {
                const next = input[i + 1];
                const next2 = input[i + 2];
                if ((next !== undefined && next >= '0' && next <= '9') ||
                    ((next === '+' || next === '-') && next2 !== undefined && next2 >= '0' && next2 <= '9')) {
                    i += 1;
                    if (input[i] === '+' || input[i] === '-')
                        i += 1;
                    while (i < n) {
                        const c = input[i];
                        if (c !== undefined && c >= '0' && c <= '9')
                            i += 1;
                        else
                            break;
                    }
                }
            }
            const raw = input.slice(start, i);
            const num = Number(raw);
            if (!Number.isFinite(num) || raw === '.') {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Invalid numeric literal "${raw}" at position ${start}.`, { pos: start, raw });
            }
            tokens.push({ type: 'number', value: num, pos: start });
            continue;
        }
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_') {
            const start = i;
            i += 1;
            while (i < n) {
                const c = input[i];
                if (c !== undefined &&
                    ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9') || c === '_')) {
                    i += 1;
                }
                else {
                    break;
                }
            }
            tokens.push({ type: 'ident', value: input.slice(start, i), pos: start });
            continue;
        }
        if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
            tokens.push({ type: 'op', value: ch, pos: i });
            i += 1;
            continue;
        }
        if (ch === '(') {
            tokens.push({ type: 'lparen', pos: i });
            i += 1;
            continue;
        }
        if (ch === ')') {
            tokens.push({ type: 'rparen', pos: i });
            i += 1;
            continue;
        }
        if (ch === ',') {
            tokens.push({ type: 'comma', pos: i });
            i += 1;
            continue;
        }
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Unexpected character "${ch}" at position ${i}.`, { pos: i, char: ch });
    }
    return tokens;
}
class Parser {
    #tokens;
    #pos = 0;
    constructor(tokens) {
        this.#tokens = tokens;
    }
    #peek() {
        return this.#tokens[this.#pos];
    }
    #consume() {
        const t = this.#tokens[this.#pos];
        this.#pos += 1;
        return t;
    }
    parse() {
        if (this.#tokens.length === 0) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', 'Expression cannot be empty.');
        }
        const node = this.#parseAddSub(1);
        if (this.#pos < this.#tokens.length) {
            const extra = this.#peek();
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Unexpected token at position ${extra?.pos ?? this.#pos}.`, { pos: extra?.pos });
        }
        return node;
    }
    #checkDepth(depth) {
        enforceLimit(depth, MAX_AST_DEPTH, 'parseExpression', 'AST depth');
    }
    #parseAddSub(depth) {
        this.#checkDepth(depth);
        let left = this.#parseMulDiv(depth + 1);
        while (true) {
            const t = this.#peek();
            if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
                this.#consume();
                const right = this.#parseMulDiv(depth + 1);
                left = { kind: 'binary', op: t.value, left, right };
            }
            else {
                break;
            }
        }
        return left;
    }
    #isImplicitMulNext(t) {
        if (!t)
            return false;
        return t.type === 'lparen' || t.type === 'ident' || t.type === 'number';
    }
    #parseMulDiv(depth) {
        this.#checkDepth(depth);
        let left = this.#parseUnary(depth + 1);
        while (true) {
            const t = this.#peek();
            if (t && t.type === 'op' && (t.value === '*' || t.value === '/')) {
                this.#consume();
                const right = this.#parseUnary(depth + 1);
                left = { kind: 'binary', op: t.value, left, right };
            }
            else if (this.#isImplicitMulNext(t)) {
                const right = this.#parseUnary(depth + 1);
                left = { kind: 'binary', op: '*', left, right };
            }
            else {
                break;
            }
        }
        return left;
    }
    #parseUnary(depth) {
        this.#checkDepth(depth);
        const t = this.#peek();
        if (t && t.type === 'op' && (t.value === '-' || t.value === '+')) {
            this.#consume();
            const arg = this.#parseUnary(depth + 1);
            return { kind: 'unary', op: t.value, arg };
        }
        return this.#parsePower(depth + 1);
    }
    #parsePower(depth) {
        this.#checkDepth(depth);
        const base = this.#parsePrimary(depth + 1);
        const t = this.#peek();
        if (t && t.type === 'op' && t.value === '^') {
            this.#consume();
            // Right-associative: 2^3^2 = 2^(3^2), and -x^2 handled by unary wrapping power
            const exp = this.#parseUnary(depth + 1);
            return { kind: 'binary', op: '^', left: base, right: exp };
        }
        return base;
    }
    #parsePrimary(depth) {
        this.#checkDepth(depth);
        const t = this.#peek();
        if (!t) {
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', 'Unexpected end of expression.');
        }
        if (t.type === 'number') {
            this.#consume();
            return { kind: 'number', value: t.value };
        }
        if (t.type === 'ident') {
            this.#consume();
            const next = this.#peek();
            if (next && next.type === 'lparen') {
                if (!(t.value in FUNCTIONS) && !TWO_ARG_FUNCTIONS.has(t.value)) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Unknown function "${t.value}" at position ${t.pos}.`, { functionName: t.value, pos: t.pos });
                }
                this.#consume(); // '('
                const args = [this.#parseAddSub(depth + 1)];
                while (this.#peek()?.type === 'comma') {
                    this.#consume(); // ','
                    args.push(this.#parseAddSub(depth + 1));
                }
                const close = this.#peek();
                if (!close || close.type !== 'rparen') {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Expected closing ")" for "${t.value}(...)"`, { pos: close?.pos });
                }
                this.#consume(); // ')'
                if (TWO_ARG_FUNCTIONS.has(t.value)) {
                    if (args.length !== 2) {
                        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Function "${t.value}" expects 2 arguments (${t.value}(base, x)), got ${args.length}.`, { functionName: t.value, pos: t.pos });
                    }
                    return { kind: 'call', name: t.value, arg: args[1], args };
                }
                if (args.length !== 1) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Function "${t.value}" expects 1 argument, got ${args.length}.`, { functionName: t.value, pos: t.pos });
                }
                return { kind: 'call', name: t.value, arg: args[0] };
            }
            return { kind: 'ident', name: t.value };
        }
        if (t.type === 'lparen') {
            this.#consume();
            const inner = this.#parseAddSub(depth + 1);
            const close = this.#peek();
            if (!close || close.type !== 'rparen') {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Unmatched "(" at position ${t.pos}.`, { pos: t.pos });
            }
            this.#consume();
            return inner;
        }
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', `Unexpected token at position ${t.pos}.`, { pos: t.pos });
    }
}
/** Parse a math expression into an immutable AST, enforcing length and depth limits. */
export function parseExpression(expr) {
    if (typeof expr !== 'string') {
        throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'parseExpression', 'Expression must be a string.');
    }
    const trimmed = expr.trim();
    enforceLimit(trimmed.length, MAX_EXPRESSION_LENGTH, 'parseExpression', 'Expression length');
    const tokens = tokenize(trimmed);
    const ast = new Parser(tokens).parse();
    return deepFreeze(ast);
}
const FORWARD_TRIG_FUNCTIONS = new Set(['sin', 'cos', 'tan', 'cot', 'sec', 'csc']);
const INVERSE_TRIG_FUNCTIONS = new Set(['asin', 'acos', 'atan', 'arccot', 'acot']);
/** Evaluate a parsed AST with the given variable/parameter bindings and angle unit. */
export function evaluateAst(node, vars = {}, angleUnit = 'rad') {
    switch (node.kind) {
        case 'number':
            return node.value;
        case 'ident': {
            if (Object.prototype.hasOwnProperty.call(vars, node.name)) {
                const val = vars[node.name];
                if (val !== undefined)
                    return val;
            }
            if (Object.prototype.hasOwnProperty.call(CONSTANTS, node.name)) {
                const c = CONSTANTS[node.name];
                if (c !== undefined)
                    return c;
            }
            throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'evaluateAst', `Unbound identifier "${node.name}".`, { identifier: node.name });
        }
        case 'unary': {
            const v = evaluateAst(node.arg, vars, angleUnit);
            return node.op === '-' ? -v : v;
        }
        case 'binary': {
            const l = evaluateAst(node.left, vars, angleUnit);
            const r = evaluateAst(node.right, vars, angleUnit);
            switch (node.op) {
                case '+':
                    return l + r;
                case '-':
                    return l - r;
                case '*':
                    return l * r;
                case '/':
                    return l / r;
                case '^':
                    return Math.pow(l, r);
            }
        }
        case 'call': {
            if (node.name === 'logBase') {
                const callArgs = getCallArgs(node);
                if (callArgs.length !== 2) {
                    throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'evaluateAst', `Function "logBase" expects 2 arguments (base, x).`, { functionName: node.name });
                }
                const baseVal = evaluateAst(callArgs[0], vars, angleUnit);
                const argVal = evaluateAst(callArgs[1], vars, angleUnit);
                if (!Number.isFinite(baseVal) ||
                    !Number.isFinite(argVal) ||
                    baseVal <= 0 ||
                    baseVal === 1 ||
                    argVal <= 0) {
                    return Number.NaN;
                }
                return Math.log(argVal) / Math.log(baseVal);
            }
            const fn = FUNCTIONS[node.name];
            if (!fn) {
                throw new FastCalcError(FASTCALC_ERROR_CODES.PARSE_ERROR, 'evaluateAst', `Unknown function "${node.name}".`, { functionName: node.name });
            }
            const argVal = evaluateAst(node.arg, vars, angleUnit);
            if (angleUnit === 'deg') {
                if (FORWARD_TRIG_FUNCTIONS.has(node.name)) {
                    return fn((argVal * Math.PI) / 180);
                }
                if (INVERSE_TRIG_FUNCTIONS.has(node.name)) {
                    return (fn(argVal) * 180) / Math.PI;
                }
            }
            return fn(argVal);
        }
    }
}
/** Compile a math expression string into a reusable evaluator function. */
export function compileExpression(expr, angleUnit = 'rad') {
    const ast = parseExpression(expr);
    return (vars = {}) => evaluateAst(ast, vars, angleUnit);
}
/** Extract all non-constant identifier names referenced in an AST. */
export function extractVariables(node) {
    const seen = new Set();
    const walk = (n) => {
        switch (n.kind) {
            case 'number':
                return;
            case 'ident':
                if (!(n.name in CONSTANTS)) {
                    seen.add(n.name);
                }
                return;
            case 'unary':
                walk(n.arg);
                return;
            case 'call':
                for (const a of getCallArgs(n))
                    walk(a);
                return;
            case 'binary':
                walk(n.left);
                walk(n.right);
                return;
        }
    };
    walk(node);
    return Object.freeze([...seen]);
}
