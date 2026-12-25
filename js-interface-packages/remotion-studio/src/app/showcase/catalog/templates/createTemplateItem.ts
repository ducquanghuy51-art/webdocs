import {CANONICAL_TEMPLATE_PURPOSES} from '@webdocs/domain-visuals/schemas';
import type {RawShowcaseItem} from '../../types';

export interface TemplateItemSpec {
  purpose: string;
  componentName: string;
  order: number;
  loadDemo: RawShowcaseItem['loadDemo'];
  /** Tài liệu của template làm theo hợp đồng. Bỏ trống với template chưa làm lại. */
  contract?: Pick<RawShowcaseItem, 'summary' | 'durationInFrames' | 'usageCode' | 'props'>;
}

export function createTemplateItem({
  purpose,
  componentName,
  order,
  loadDemo,
  contract,
}: TemplateItemSpec): RawShowcaseItem {
  const spec = CANONICAL_TEMPLATE_PURPOSES.find((item) => item.id === purpose);
  if (!spec) {
    throw new Error(`Không có mục đích template "${purpose}" trong danh mục chung.`);
  }
  const folder = contract ? `${spec.group}/${purpose}` : spec.group;
  return {
    id: `video-template-${purpose}`,
    order,
    libraryId: 'templates',
    templatePurpose: purpose,
    libraryLabel: 'Video Templates',
    packageName: '@remotion-studio/video-templates',
    name: componentName,
    filePath: `src/lib/video/templates/${folder}/${componentName}.tsx`,
    summary: `Mẫu ${spec.labelVi}, dùng được với cả 4 theme.`,
    durationInFrames: 90,
    fps: 30,
    width: contract ? 1920 : 1280,
    height: contract ? 1080 : 720,
    supportsMultiAspect: Boolean(contract),
    loadDemo,
    usageCode: `<${componentName} />`,
    props: [
      { name: 'title', type: 'string', defaultValue: 'optional', description: 'Tiêu đề chính của scene.' },
      { name: 'subtitle', type: 'string', defaultValue: 'optional', description: 'Phụ đề mô tả.' },
      { name: 'eyebrow', type: 'string', defaultValue: 'optional', description: 'Nhãn dẫn đầu.' },
    ],
    ...contract,
  };
}
