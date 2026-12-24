import type { SlidePurposeMeta } from '../../../../core/types';

export const keyTakeawayQuoteMeta: SlidePurposeMeta = {
  purpose: 'key-takeaway-quote',
  label: 'Key Takeaway Quote',
  viLabel: 'Trích dẫn & Luận điểm',
  description:
    'Nhấn mạnh một phát biểu trọng tâm, hệ quả quan trọng hoặc trích dẫn kinh điển ở vị trí trung tâm cùng nguồn trích dẫn và ngữ cảnh ứng dụng.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'closing',
  styles: [
    {
      id: 'key-takeaway-quote/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'KeyTakeawayQuoteEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'key-takeaway-quote/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'KeyTakeawayQuoteKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'key-takeaway-quote/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'KeyTakeawayQuoteBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
