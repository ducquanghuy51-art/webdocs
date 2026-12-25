import {describe, expect, it} from 'vitest';
import {SHOWCASE_ITEMS} from '../../../src/app/showcase/registry';
import {VIDEO_TEMPLATE_REGISTRY} from '../../../src/lib/video/templates/registry';

const DATA_SOURCES = import.meta.glob<string>('../../../src/app/showcase/catalog/**/*.data.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const EXAMPLE_MODULES = import.meta.glob<Record<string, unknown>>('../../../examples/videos/*.tsx');

describe('Danh mục Showcase tách theo nhóm', () => {
  it('tệp dữ liệu không kéo demo, ví dụ hoặc thư viện vào gói tải lần đầu', () => {
    expect(Object.keys(DATA_SOURCES).length).toBeGreaterThan(25);
    for (const [file, source] of Object.entries(DATA_SOURCES)) {
      // Phần đầu tệp, trước hằng dữ liệu: nơi duy nhất có import thật (phần sau là mã mẫu trong chuỗi).
      const header = source.slice(0, source.indexOf('\nexport const '));
      const staticImports = [...header.matchAll(/^import .*from '([^']+)';$/gm)].map((m) => m[1]);
      expect(
        staticImports.filter((from) => !['../../types', './createTemplateItem'].includes(from!)),
        file,
      ).toEqual([]);
    }
  });

  it('mọi mục tải được demo của mình', async () => {
    for (const item of SHOWCASE_ITEMS) {
      expect(typeof (await item.loadDemo()), item.id).toBe('function');
    }
  }, 60_000);

  it('thời lượng ví dụ ghi trong danh mục khớp hằng số của tệp ví dụ', async () => {
    let compared = 0;
    for (const item of SHOWCASE_ITEMS.filter((entry) => entry.libraryId === 'examples')) {
      const load = EXAMPLE_MODULES[`../../../${item.filePath}`];
      expect(load, item.filePath).toBeDefined();
      const module = await load!();
      const demo = await item.loadDemo();
      expect(Object.values(module), item.id).toContain(demo);
      const durations = Object.entries(module)
        .filter(([name]) => name.endsWith('_DURATION_FRAMES'))
        .map(([, value]) => value);
      if (durations.length > 0) {
        expect(durations, item.id).toContain(item.durationInFrames);
        compared += 1;
      }
    }
    expect(compared).toBeGreaterThanOrEqual(95);
  }, 60_000);

  it('mục template khớp danh sách template của thư viện', () => {
    const items = SHOWCASE_ITEMS.filter((item) => item.libraryId === 'templates');
    // Template làm theo hợp đồng nằm trong thư mục mang tên mục đích của nó.
    const flatPath = (path: string, purpose: string) => path.replace(`/${purpose}/`, '/');
    expect(
      items.map((item) => [
        item.id,
        item.name,
        flatPath(item.filePath, item.id.replace('video-template-', '')),
      ]),
    ).toEqual(
      VIDEO_TEMPLATE_REGISTRY.map((entry) => [
        `video-template-${entry.purpose}`,
        entry.componentName,
        `src/lib/video/templates/${entry.group}/${entry.componentName}.tsx`,
      ]),
    );
  });
});
