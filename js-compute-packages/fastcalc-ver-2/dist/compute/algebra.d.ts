import { type ExprNode } from '../internal/parser/index.js';
import type { BigRat, ComputePolynomialOptions, CreatePolynomialOptions, IntervalSetEntity, NumberInput, PolynomialAnalysisResult, PolynomialEntity, PolynomialInput, PolynomialOpKind, PolynomialOpResult, SimplifiedExpressionResult } from '../types/index.js';
export declare function formatAstExpr(node: ExprNode): string;
export declare function formatAstLatex(node: ExprNode): string;
export type MonomialMap = Readonly<Record<string, number>>;
export type PolyTerm = {
    readonly coeff: BigRat;
    readonly factors: MonomialMap;
};
export type PolyMap = Map<string, PolyTerm>;
export declare function expandToPolyMap(node: ExprNode, atomRegistry: Map<string, ExprNode>): PolyMap;
export declare function polyMapToAst(poly: PolyMap, atomRegistry: Map<string, ExprNode>): ExprNode;
export declare function simplifyAstNode(node: ExprNode): ExprNode;
export declare function combineLikeAdditiveTerms(node: ExprNode): ExprNode;
/** Simplify an algebraic expression using exact rational constant folding and identity laws. */
export declare function simplifyExpression(exprOrAst: string | ExprNode): SimplifiedExpressionResult;
/** Expand products and non-negative integer powers of an expression and combine like terms. */
export declare function expandExpression(exprOrAst: string | ExprNode): SimplifiedExpressionResult;
/** Convert an expression string, AST, polynomial, interval set, or BigRat to LaTeX. */
export declare function formatLatex(target: string | ExprNode | PolynomialEntity | IntervalSetEntity | BigRat): string;
export declare function trimPolyCoeffs(coeffs: readonly BigRat[]): readonly BigRat[];
export declare function buildPolynomialEntity(rawCoeffs: readonly BigRat[], variable: string, options?: CreatePolynomialOptions, operation?: string): PolynomialEntity;
export declare function extractUnivariateCoeffs(expr: string, variable: string, operation: string): readonly BigRat[];
/** Create an exact univariate polynomial entity over Q[x] from coefficients or expression string. */
export declare function createPolynomial(coeffsOrExpr: readonly NumberInput[] | string, options?: CreatePolynomialOptions): PolynomialEntity;
export declare function polyCoeffsAdd(a: readonly BigRat[], b: readonly BigRat[], sign?: 1 | -1): readonly BigRat[];
export declare function polyCoeffsMul(a: readonly BigRat[], b: readonly BigRat[]): readonly BigRat[];
export declare function polyCoeffsDiv(a: readonly BigRat[], b: readonly BigRat[], operation: string): {
    quotient: readonly BigRat[];
    remainder: readonly BigRat[];
};
export declare function polyCoeffsGcd(a: readonly BigRat[], b: readonly BigRat[]): readonly BigRat[];
/** Analyze a univariate polynomial: derivative, antiderivative, rational roots, factorization over Q, and Vieta formulas. */
export declare function computePolynomial(polyInput: PolynomialInput, options?: ComputePolynomialOptions): PolynomialAnalysisResult;
/** Perform exact univariate polynomial operations over Q[x]: add, sub, mul, div, gcd, compose. */
export declare function computePolynomialOp(aInput: PolynomialInput, op: PolynomialOpKind, bInput: PolynomialInput): PolynomialOpResult;
