import { type ExprNode } from '../internal/parser/index.js';
export declare function extractUnivariatePoly(node: ExprNode, variable: string): number[] | null;
export declare function extractRationalPolynomials(node: ExprNode, variable: string): {
    readonly num: number[];
    readonly den: number[];
} | null;
export declare function snapNiceNumber(val: number, tol?: number): number;
export declare function computeRationalEndAsymptote(num: readonly number[], den: readonly number[]): {
    readonly horizontal?: number;
    readonly oblique?: {
        readonly slope: number;
        readonly intercept: number;
    };
};
interface BigFrac {
    readonly n: bigint;
    readonly d: bigint;
}
export interface QuadSurd {
    readonly a: BigFrac;
    readonly b: BigFrac;
    readonly d: bigint;
}
export declare function evalAstInQuadField(node: ExprNode, variable: string, xVal: QuadSurd): QuadSurd | null;
export declare function parseQuadSurdFromExact(exactExpr: string): QuadSurd | null;
export declare function computeRationalLimitAtInfExact(num: readonly number[], den: readonly number[]): string | null;
export declare function formatQuadSurdLatex(q: QuadSurd): string | null;
export {};
