export interface CodeToken {
    text: string;
    color: string;
}
export type CodeTokenizer = (line: string, mode?: 'dark' | 'light') => CodeToken[];
export type CodeLanguage = 'ts' | 'js' | 'python' | 'cpp' | 'sql' | 'html' | 'plain';
export interface SyntaxPalette {
    plain: string;
    string: string;
    number: string;
    keyword: string;
    type: string;
    builtin: string;
    punctuation: string;
    comment: string;
    tag: string;
    attr: string;
}
export declare const getSyntaxPalette: (mode?: 'dark' | 'light') => SyntaxPalette;
/**
 * Scanner for JS / TS properly handling strings containing "//" and inline /* ... *\/ comments.
 */
export declare const tokenizeJsTs: CodeTokenizer;
/**
 * Tokenizer for Python (# comments, f-strings, triple quotes, Python keywords & builtins).
 */
export declare const tokenizePython: CodeTokenizer;
/**
 * Tokenizer for C / C++ (#include preprocessor directives, std types, // and /* *\/ comments).
 */
export declare const tokenizeCpp: CodeTokenizer;
/**
 * Case-insensitive SQL tokenizer (-- comments, /* *\/ comments, keywords, functions, strings).
 */
export declare const tokenizeSql: CodeTokenizer;
/**
 * Tokenizer for HTML / XML markup (comments, tags, attributes, string values).
 */
export declare const tokenizeHtml: CodeTokenizer;
export declare const tokenizePlain: CodeTokenizer;
export declare const getTokenizerForLanguage: (language?: CodeLanguage) => CodeTokenizer;
export declare const inferCodeLanguage: (filename?: string, languageLabel?: string) => CodeLanguage;
/**
 * Deterministic lightweight tokenizer returning static inline token colors.
 * Defaults to JS/TS when language is omitted, preserving full backward compatibility.
 */
export declare const tokenizeCodeLine: (line: string, mode?: 'dark' | 'light', language?: CodeLanguage) => CodeToken[];
/**
 * Slice a pre-tokenized line cleanly to `maxChars` so typewriter reveals preserve
 * full-line syntax coloring without mid-string flicker.
 */
export declare const sliceTokensToLength: (tokens: readonly CodeToken[], maxChars: number) => CodeToken[];
