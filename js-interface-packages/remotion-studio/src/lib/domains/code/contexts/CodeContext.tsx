import React, {createContext, useContext} from 'react';
import {CodeLanguage, CodeTokenizer} from '../tokenizers';

export interface CodeContextValue {
  fontSize: number;
  lineHeight: number;
  paddingTop: number;
  paddingBottom: number;
  scrollOffsetLines: number;
  language: CodeLanguage;
  tokenizeLine: CodeTokenizer;
}

const CodeContext = createContext<CodeContextValue | null>(null);

export interface CodeContextProviderProps {
  value: CodeContextValue;
  children: React.ReactNode;
}

export const CodeContextProvider: React.FC<CodeContextProviderProps> = ({
  value,
  children,
}) => <CodeContext.Provider value={value}>{children}</CodeContext.Provider>;

export const useCodeContext = (): CodeContextValue | null => useContext(CodeContext);
