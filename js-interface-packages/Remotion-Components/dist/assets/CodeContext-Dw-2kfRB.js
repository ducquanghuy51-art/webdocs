var e=`import React, {createContext, useContext} from 'react';\r
import {CodeLanguage, CodeTokenizer} from './tokenizers';\r
\r
export interface CodeContextValue {\r
  fontSize: number;\r
  lineHeight: number;\r
  paddingTop: number;\r
  paddingBottom: number;\r
  scrollOffsetLines: number;\r
  language: CodeLanguage;\r
  tokenizeLine: CodeTokenizer;\r
}\r
\r
const CodeContext = createContext<CodeContextValue | null>(null);\r
\r
export interface CodeContextProviderProps {\r
  value: CodeContextValue;\r
  children: React.ReactNode;\r
}\r
\r
export const CodeContextProvider: React.FC<CodeContextProviderProps> = ({\r
  value,\r
  children,\r
}) => <CodeContext.Provider value={value}>{children}</CodeContext.Provider>;\r
\r
export const useCodeContext = (): CodeContextValue | null => useContext(CodeContext);\r
`;export{e as default};