import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import {CANONICAL_TEMPLATE_PURPOSES} from '@webdocs/domain-visuals/schemas';
import {templateEntry} from '@webdocs/studio-shell';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import App from '../../src/App';
import {TemplateFilters} from '../../src/app/studio/TemplateFilters';
import OverviewScreen from '../../src/app/screens/OverviewScreen';
import {renderComponentLibraryWorkbench} from '../../src/app/screens/componentLibraryWorkbench';
import {describeLocation} from '../../src/app/studio/location';
import {SLOT_ITEMS} from '../../src/app/studio/slots';
import {filterTemplates, type TemplateCriteria} from '../../src/app/studio/templateFilter';
import {useStudioApp, type StudioApp} from '../../src/app/studio/useStudioApp';

/** Dựng một mảnh giao diện với trạng thái thật của app, ghi đè những trường cần thử. */
function renderWith(view: (app: StudioApp) => React.ReactNode, overrides: Partial<StudioApp> = {}): string {
  const Harness = () => <>{view({...useStudioApp(), ...overrides})}</>;
  return renderToStaticMarkup(<Harness />);
}

function readState(): StudioApp {
  let state: StudioApp | undefined;
  renderWith((app) => ((state = app), null));
  return state!;
}

const attributeOf = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((match) => match[1]);

const ALL_TEMPLATES: TemplateCriteria = {
  group: 'all',
  query: '',
  aspect: 'all',
  role: 'all',
  packageFilter: 'all',
  audienceView: 'end-user',
};

describe('Remotion Studio trên khung chung', () => {
  it('mở bằng Ví dụ, theme Editorial, tên lấy từ danh mục chung', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('data-studio-shell="remotion"');
    expect(html).toContain('data-studio-examples-gallery');
    expect(html).toMatch(/aria-pressed="true"[^>]*data-item-id="editorial"/);
    for (const label of ['Tổng quan', 'Ví dụ', 'Mẫu dựng sẵn', 'Hình chuyên ngành', 'Khối cơ bản', 'Bố cục', 'Tính toán', 'Chuyển cảnh', 'Chuyển động', 'Biên dịch MDX']) {
      expect(html).toContain(label);
    }
    for (const {id} of CANONICAL_TEMPLATE_PURPOSES) expect(html).toContain(templateEntry(id)!.labelVi.replace('&', '&amp;'));
  });

  it('cây template dùng mã mục đích của danh mục chung', () => {
    const purposes = readState().templateGroups.map((group) => group.purpose);
    expect([...purposes].sort()).toEqual(CANONICAL_TEMPLATE_PURPOSES.map((spec) => spec.id).sort());
  });

  it('đường dẫn không giữ mục đã mở trước đó khi đang ở danh sách', () => {
    const app = readState();
    const template = app.templateItems[0];
    const onList = describeLocation({...app, pillar: 'templates', screen: 'gallery', activeItem: template});
    expect(onList).toEqual({activeTemplateId: undefined, itemTitle: undefined});
    const onDetail = describeLocation({...app, pillar: 'templates', screen: 'detail', activeItem: template});
    expect(onDetail.activeTemplateId).toBe(`${template.templatePurpose}::editorial`);
    expect(describeLocation({...app, pillar: 'lab', screen: 'detail', activeItem: template}).activeTemplateId).toBeUndefined();
  });

  it('Tổng quan dùng StudioOverview với số đếm thật', () => {
    const html = renderWith((app) => <OverviewScreen app={app} />);
    expect(html).toContain('data-studio-overview="remotion"');
    expect(html).toContain(`data-item-id="domains" data-item-group="library" data-count="${DOMAIN_CATALOG_METADATA.length}"`);
  });

  it('ngăn hình đặc thù ghi đúng số hình dùng chung và liệt kê đúng số đã hứa', () => {
    const app = readState();
    const html = renderWith(renderComponentLibraryWorkbench, {componentSlot: 'domains', showNativeDomains: true, slotItems: app.nativeDomainItems});
    expect(html).toContain(`(${DOMAIN_CATALOG_METADATA.length})`);
    expect(html).not.toContain('(0)');
    expect(attributeOf(html, /class="ws-workbench-grid" data-count="(\d+)"/g)).toEqual([String(app.nativeDomainItems.length)]);
  });

  it('danh mục mẫu vẫn lọc được theo người dùng, vai trò, gói và khổ', () => {
    const html = renderWith((app) => <TemplateFilters app={app} />);
    for (const label of ['Người dùng cuối', 'Nhà phát triển', 'Lọc theo vai trò', 'Lọc theo gói tính toán', 'Lọc theo tỷ lệ khung']) {
      expect(html).toContain(label);
    }
    const app = readState();
    expect(app.templateItems.length).toBeGreaterThan(0);
    for (const criteria of [{role: 'layout'}, {packageFilter: 'fastgeo'}] as const) {
      expect(filterTemplates({...ALL_TEMPLATES, ...criteria}).length).toBeLessThan(app.templateItems.length);
    }
    expect(filterTemplates(ALL_TEMPLATES)).toHaveLength(app.templateItems.length);
  });

  it('thẻ khối cơ bản và bố cục vẫn ghi gói và kích thước', () => {
    for (const slot of ['primitives', 'layouts'] as const) {
      const item = SLOT_ITEMS[slot][0];
      const html = renderWith(renderComponentLibraryWorkbench, {componentSlot: slot, slotItems: [item], activeItem: item});
      expect(html).toContain(item.packageName);
      expect(html).toContain(`${item.width}×${item.height}`);
    }
  });

  it('chỉ dùng biến --ws-* mà khung chung có khai', () => {
    const read = (dir: string, ext: RegExp): string =>
      readdirSync(dir, {recursive: true, encoding: 'utf8'})
        .filter((file) => ext.test(file))
        .map((file) => readFileSync(path.join(dir, file), 'utf8'))
        .join('\n');
    const root = path.resolve(__dirname, '../../src');
    const declared = new Set(attributeOf(read(path.resolve(root, '../../studio-shell/src'), /\.css$/), /(--ws-[\w-]+)\s*:/g));
    const used = attributeOf(read(root, /\.(tsx?|css)$/), /var\((--ws-[\w-]+)/g);
    expect(used.filter((name) => !declared.has(name))).toEqual([]);
  });
});
