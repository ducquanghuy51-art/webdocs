import {CANONICAL_TEMPLATE_PURPOSES} from '@webdocs/domain-visuals/schemas';
import type {RawShowcaseItem} from '../../types';

export interface TemplateItemSpec {
  purpose: string;
  componentName: string;
  order: number;
  loadDemo: RawShowcaseItem['loadDemo'];
}

export function createTemplateItem({
  purpose,
  componentName,
  order,
  loadDemo,
}: TemplateItemSpec): RawShowcaseItem {
  const spec = CANONICAL_TEMPLATE_PURPOSES.find((item) => item.id === purpose);
  if (!spec) {
    throw new Error(`Không có mục đích template "${purpose}" trong danh mục chung.`);
  }
  return {
    id: `video-template-${purpose}`,
    order,
    libraryId: 'templates',
    libraryLabel: 'Video Templates',
    packageName: '@remotion-studio/video-templates',
    name: componentName,
    filePath: `src/lib/video/templates/${spec.group}/${componentName}.tsx`,
    summary: `Template ${spec.labelVi} (${spec.group}) tương thích 4 theme chuẩn.`,
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    loadDemo,
    usageCode: `<${componentName} />`,
    props: [
      { name: 'title', type: 'string', defaultValue: 'optional', description: 'Tiêu đề chính của scene.' },
      { name: 'subtitle', type: 'string', defaultValue: 'optional', description: 'Phụ đề mô tả.' },
      { name: 'eyebrow', type: 'string', defaultValue: 'optional', description: 'Nhãn dẫn đầu.' },
    ],
  };
}
