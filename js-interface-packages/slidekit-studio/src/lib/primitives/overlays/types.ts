export type CalloutSemanticKind = 'definition' | 'intuition' | 'warning' | 'insight' | 'note';

export interface FootnoteReferenceItem {
  id: string;
  marker?: string;
  text: string;
}

export type SumiInkVariant = 'underline' | 'circle' | 'bracket' | 'highlight';
