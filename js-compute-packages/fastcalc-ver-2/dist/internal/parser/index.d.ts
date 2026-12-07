export declare const MAX_EXPRESSION_LENGTH = 512;
export declare const MAX_AST_DEPTH = 32;
export type ExprNode = Readonly<{
    kind: 'number';
    value: number;
}> | Readonly<{
    kind: 'ident';
    name: string;
}> | Readonly<{
    kind: 'unary';
    op: '-' | '+';
    arg: ExprNode;
}> | Readonly<{
    kind: 'binary';
    op: '+' | '-' | '*' | '/' | '^';
    left: ExprNode;
    right: ExprNode;
}> | Readonly<{
    kind: 'call';
    name: string;
    arg: ExprNode;
    args?: readonly ExprNode[] | undefined;
}>;
export declare function getCallArgs(node: Extract<ExprNode, {
    kind: 'call';
}>): readonly ExprNode[];
export declare function makeCallNode(name: string, args: readonly ExprNode[]): ExprNode;
/** Parse a math expression into an immutable AST, enforcing length and depth limits. */
export declare function parseExpression(expr: string): ExprNode;
/** Evaluate a parsed AST with the given variable/parameter bindings and angle unit. */
export declare function evaluateAst(node: ExprNode, vars?: Readonly<Record<string, number>>, angleUnit?: 'rad' | 'deg'): number;
/** Compile a math expression string into a reusable evaluator function. */
export declare function compileExpression(expr: string, angleUnit?: 'rad' | 'deg'): (vars?: Readonly<Record<string, number>>) => number;
/** Extract all non-constant identifier names referenced in an AST. */
export declare function extractVariables(node: ExprNode): readonly string[];
