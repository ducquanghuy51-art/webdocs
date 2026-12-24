import type { SlidePurposeMeta } from '../../../../core/types';

export const systemArchitectureMeta: SlidePurposeMeta = {
  purpose: 'system-architecture',
  label: 'System Architecture',
  viLabel: 'Kiến trúc Hệ thống & Luồng Dữ liệu',
  description:
    'Bố cục kỹ thuật cho hệ thống phân tán và trình biên dịch với ArchitectureNodeCanvas định tuyến trực giao Manhattan, bảng thông số SLA và TerminalBlock kiểm chứng.',
  subjects: ['cs', 'presentation'],
  flowStage: 'visual',
  styles: [
    {
      id: 'system-architecture/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'SystemArchitectureEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'system-architecture/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'SystemArchitectureKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'system-architecture/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'SystemArchitectureBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
