import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { practiceEntryMetas, practiceStyles } from '../meta';

export const systemArchitectureMeta: SlidePurposeMeta = {
  purpose: 'system-architecture',
  label: 'System Architecture',
  viLabel: 'Kiến trúc hệ thống',
  description: 'Các tầng của hệ thống, sơ đồ khối theo bước, thông số và nhật ký lệnh.',
  subjects: ['cs'],
  flowStage: 'practice',
  styles: practiceStyles('system-architecture', 'SystemArchitecture'),
};

export const systemArchitectureSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'layers', label: 'Các tầng', type: 'records', group: 'objectives', itemFields: [['title', 'Tên tầng'], ['detail', 'Nhiệm vụ'], ['metric', 'Chỉ số']] },
  { key: 'nodes', label: 'Các khối', type: 'records', group: 'objectives', itemFields: [['id', 'Mã khối'], ['title', 'Tên khối'], ['detail', 'Mô tả'], ['layer', 'Tầng, từ 0']] },
  { key: 'edges', label: 'Đường nối', type: 'records', group: 'objectives', itemFields: [['from', 'Từ mã'], ['to', 'Đến mã'], ['label', 'Nhãn']] },
  { key: 'specs', label: 'Thông số', type: 'records', group: 'objectives', itemFields: [['label', 'Tên'], ['value', 'Giá trị'], ['unit', 'Đơn vị'], ['badge', 'Mã']] },
  { key: 'terminalEntries', label: 'Nhật ký lệnh', type: 'records', group: 'objectives', itemFields: [['kind', 'command, stdout, success…'], ['text', 'Nội dung']] },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const systemArchitectureEntryMetas = practiceEntryMetas(systemArchitectureMeta, systemArchitectureSchema, { tags: ['Sơ đồ khối', 'Terminal'], supportsSteps: true });
