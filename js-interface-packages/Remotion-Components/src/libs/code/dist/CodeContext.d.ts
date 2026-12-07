import React from 'react';
import { CodeLanguage, CodeTokenizer } from './tokenizers';
export interface CodeContextValue {
    fontSize: number;
    lineHeight: number;
    paddingTop: number;
    paddingBottom: number;
    scrollOffsetLines: number;
    language: CodeLanguage;
    tokenizeLine: CodeTokenizer;
}
export interface CodeContextProviderProps {
    value: CodeContextValue;
    children: React.ReactNode;
}
export declare const CodeContextProvider: React.FC<CodeContextProviderProps>;
export declare const useCodeContext: () => CodeContextValue | null;
