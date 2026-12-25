import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { NAV_CATALOG, TEMPLATE_CATALOG } from '../src/generated/catalog.js';
import {
  AgentsDocModal,
  CANONICAL_THEME_SWATCHES,
  STUDIO_TARGETS,
  StudioCommandSearch,
  StudioFilterRibbon,
  StudioInspectorDrawer,
  StudioShellLayout,
  StudioComponentWorkbench,
  StudioExampleDetailView,
  StudioExamplesGallery,
  StudioTemplateWorkbench,
  StudioSyncSummaryCard,
  StudioCompilerWorkbench,
  StudioLabWorkbench,
  StudioCatalogFilter,
  StudioOverview,
  StudioStateView,
  matchesQuery,
  type StudioId,
  type StudioShellLayoutProps,
} from '../src/index.js';

const h = React.createElement;

test('STUDIO_TARGETS and CANONICAL_THEME_SWATCHES define canonical ecosystem metadata', () => {
  assert.deepEqual(
    STUDIO_TARGETS.map((s) => ({ id: s.id, port: s.port })),
    [
      { id: 'remotion', port: 3100 },
      { id: 'slidekit', port: 3101 },
      { id: 'mdxbook', port: 3102 },
    ],
  );
  assert.deepEqual(
    CANONICAL_THEME_SWATCHES.map((t) => t.id),
    ['editorial', 'modern', 'blueprint', 'chalkboard'],
  );
});

test('StudioShellLayout renders 4 pillars, switcher, theme swatches, devMode, and dark shell', () => {
  const htmlLight = renderToStaticMarkup(
    h(StudioShellLayout, {
      activeStudio: 'mdxbook',
      activePillar: 'examples',
      onSelectPillar: () => {},
      examplesCount: 7,
      activeThemeId: 'editorial',
      onSelectTheme: () => {},
      devMode: false,
      onToggleDevMode: () => {},
      shellDark: false,
      onToggleShellDark: () => {},
      inspectorOpen: true,
      onToggleInspector: () => {},
      inspectorProps: {
        open: true,
        activeTab: 'usage',
        onTabChange: () => {},
        codeText: '<DomainFigure component="VariationTableView" />',
      },
      filterRibbon: h(StudioFilterRibbon, {
        chips: [
          { id: 'all', label: 'Tất cả', count: 40 },
          { id: 'math', label: 'Toán', count: 10 },
        ],
        activeChipId: 'all',
        onSelectChip: () => {},
        viewMode: 'grid',
        onViewModeChange: () => {},
      }),
      children: h('div', { className: 'book-content-sample' }, 'Nội dung sách'),
    }),
  );

  assert.match(htmlLight, /data-studio-shell="mdxbook"/);
  assert.doesNotMatch(htmlLight, /ws-dark/);
  assert.match(htmlLight, /Tổng quan/);
  assert.match(htmlLight, /Examples/);
  assert.match(htmlLight, /Templates/);
  assert.match(htmlLight, /Editorial/);
  assert.doesNotMatch(htmlLight, /Lõi vận hành/);
  assert.match(htmlLight, /DomainFigure/);

  const htmlDarkDev = renderToStaticMarkup(
    h(StudioShellLayout, {
      activeStudio: 'remotion',
      activePillar: 'components',
      onSelectPillar: () => {},
      activeComponentSlot: 'core',
      devMode: true,
      onToggleDevMode: () => {},
      shellDark: true,
      labItems: [{ id: 'timeline', label: 'Timeline Lab' }],
      children: h('div', null, 'Stage'),
    }),
  );

  assert.match(htmlDarkDev, /ws-dark/);
  assert.match(htmlDarkDev, /Lõi vận hành/);
  assert.match(htmlDarkDev, /Studio Lab/);
  assert.match(htmlDarkDev, /Timeline Lab/);
});

test('StudioInspectorDrawer, StudioCommandSearch, and AgentsDocModal render cleanly when open', () => {
  const insHtml = renderToStaticMarkup(
    h(StudioInspectorDrawer, {
      open: true,
      activeTab: 'props',
      onTabChange: () => {},
      propsPanel: h('div', null, 'Live Props Form'),
    }),
  );
  assert.match(insHtml, /Live Props Form/);

  const searchHtml = renderToStaticMarkup(
    h(StudioCommandSearch, {
      open: true,
      onClose: () => {},
      items: [{ id: 'vt', title: 'VariationTable', category: 'Domains', onSelect: () => {} }],
    }),
  );
  assert.match(searchHtml, /VariationTable/);

  const agentsHtml = renderToStaticMarkup(
    h(AgentsDocModal, {
      open: true,
      onClose: () => {},
    }),
  );
  assert.match(agentsHtml, /AGENTS\.md/);
});

test('StudioComponentWorkbench, StudioTemplateWorkbench, and 3-tab StudioInspectorDrawer render cleanly', () => {
  const items = [
    {
      id: 'VariationTableView',
      name: 'SlideVariationTable',
      title: 'Bảng biến thiên',
      description: 'Khảo sát dấu đạo hàm.',
      categoryLabel: 'Toán học',
      badges: ['fastcalc'],
    },
    {
      id: 'UnitCircleView',
      name: 'SlideUnitCircle',
      title: 'Đường tròn lượng giác',
      categoryLabel: 'Toán học',
    },
  ];

  const gridHtml = renderToStaticMarkup(
    h(StudioComponentWorkbench, {
      items,
      activeItemId: 'VariationTableView',
      onSelectItem: () => {},
      viewMode: 'grid',
      onViewModeChange: () => {},
      renderStage: (it) => h('div', null, it.name),
    }),
  );
  assert.match(gridHtml, /data-studio-workbench="grid"/);
  assert.match(gridHtml, /SlideVariationTable/);
  assert.match(gridHtml, /SlideUnitCircle/);

  const stageHtml = renderToStaticMarkup(
    h(StudioComponentWorkbench, {
      items,
      activeItemId: 'VariationTableView',
      onSelectItem: () => {},
      viewMode: 'stage',
      onViewModeChange: () => {},
      mediaControls: h('span', null, 'Step 1/4'),
      onCopySnippet: () => {},
      renderStage: (it) => h('div', { 'data-stage': it.id }, it.title),
    }),
  );
  assert.match(stageHtml, /data-studio-workbench="stage"/);
  assert.match(stageHtml, /data-studio-control="prev"/);
  assert.match(stageHtml, /data-studio-control="next"/);
  assert.match(stageHtml, /Step 1\/4/);
  assert.match(stageHtml, /data-stage="VariationTableView"/);

  const tplHtml = renderToStaticMarkup(
    h(StudioTemplateWorkbench, {
      purpose: 'concept-definition',
      title: 'Định nghĩa khái niệm',
      themeId: 'editorial',
      componentName: 'SlideConceptDefinitionTemplate',
      mdxSnippet: '<SlideConceptDefinitionTemplate />',
      jsxSnippet: 'export const Demo = () => <SlideConceptDefinitionTemplate />;',
      stageFooter: h('div', null, 'Stage Controls'),
      children: h('div', null, 'Template Canvas'),
    }),
  );
  assert.match(tplHtml, /data-template-workbench="concept-definition"/);
  assert.match(tplHtml, /data-item-id="concept-definition" data-item-group="(?!unknown)[a-z-]+"/);
  assert.match(tplHtml, /SlideConceptDefinitionTemplate/);
  assert.match(tplHtml, /Preview/);
  assert.match(tplHtml, /MDX/);
  assert.match(tplHtml, /JSX/);
  assert.match(tplHtml, /Stage Controls/);
  assert.match(tplHtml, /Template Canvas/);

  const schemaHtml = renderToStaticMarkup(
    h(StudioInspectorDrawer, {
      open: true,
      activeTab: 'schema',
      onTabChange: () => {},
      schemaRows: [
        { name: 'xValues', type: 'string[]', required: true, description: 'Các mốc x' },
      ],
    }),
  );
  assert.match(schemaHtml, />Props</);
  assert.match(schemaHtml, /Cú pháp/);
  assert.match(schemaHtml, /Schema/);
  assert.match(schemaHtml, /xValues/);
  assert.match(schemaHtml, /bắt buộc/);
});

test('StudioComponentWorkbench renders SyncTier badges/filter and StudioSyncSummaryCard renders cleanly', () => {
  const mixedItems = [
    {
      id: 'dom-1',
      name: 'SlideVariationTable',
      title: 'Bảng biến thiên',
      categoryLabel: 'Toán học',
      syncTier: 'synced-100' as const,
    },
    {
      id: 'nat-1',
      name: 'EditorialTheoremCard',
      title: 'Thẻ định lý',
      categoryLabel: 'Signatures',
      syncTier: 'studio-native' as const,
    },
  ];
  const wbHtml = renderToStaticMarkup(
    h(StudioComponentWorkbench, {
      items: mixedItems,
      activeItemId: 'dom-1',
      onSelectItem: () => {},
      viewMode: 'grid',
      onViewModeChange: () => {},
      renderStage: (it) => h('div', null, it.name),
    }),
  );
  assert.match(wbHtml, /Lọc theo phạm vi/);
  assert.match(wbHtml, /Lõi chung/);
  assert.match(wbHtml, /Đặc thù/);

  const summaryHtml = renderToStaticMarkup(
    h(StudioSyncSummaryCard, {
      studioLabel: 'SlideKit',
      syncedGroups: [{ label: 'Canonical Domain Visuals', count: 48 }],
      nativeGroups: [{ label: 'Signatures', count: 4 }],
      infraGroups: [{ label: 'Core Runtime', count: 4 }],
    }),
  );
  assert.match(summaryHtml, /Canonical Domain Visuals/);
  assert.match(summaryHtml, /Riêng của SlideKit/);
  assert.match(summaryHtml, /Core Runtime/);
});

test('StudioExamplesGallery renders search, category chips, cards, and load more cleanly', () => {
  const html = renderToStaticMarkup(
    h(StudioExamplesGallery, {
      subtitle: 'Danh mục mẫu',
      maxVisible: 1,
      onLoadMore: () => {},
      items: [
        {
          id: 'ex-1',
          title: 'Tích phân Gauss',
          description: 'Tính diện tích dưới đường cong chuẩn.',
          mediumLabel: 'Live Deck',
          themeBadge: 'EDITORIAL',
          metaLabel: '1 slide',
          category: 'Toán',
          tags: ['fastcalc', 'faststats'],
          onSelect: () => {},
        },
        {
          id: 'ex-2',
          title: 'Dijkstra',
          mediumLabel: 'Live Deck',
          category: 'Tin',
          onSelect: () => {},
        },
      ],
    }),
  );
  assert.match(html, /data-studio-examples-gallery/);
  assert.match(html, /Tích phân Gauss/);
  assert.match(html, /Editorial/);
  assert.match(html, /fastcalc/);
  assert.match(html, /Xem thêm \(còn 1\)/);
});

test('StudioExampleDetailView renders subbar, horizontal split, and 4-tab code inspector cleanly', () => {
  const html = renderToStaticMarkup(
    h(StudioExampleDetailView, {
      title: 'Tích phân Gauss',
      onBack: () => {},
      badges: ['fastcalc', 'faststats'],
      metaText: '1 slide',
      hasPrev: true,
      hasNext: false,
      onPrev: () => {},
      onNext: () => {},
      codeSources: {
        compute: 'export const area = 5.476;',
        interface: '<SlideFunctionAnalysisTemplate />',
        mdx: '## Tích phân Gauss',
        runtime: '{ "area": 5.476 }',
      },
      stageFooter: h('span', null, 'Footer Controls'),
      children: h('div', null, 'Preview Canvas'),
    }),
  );
  assert.match(html, /data-studio-example-detail="split"/);
  assert.match(html, /data-studio-control="back"/);
  assert.match(html, /Preview/);
  assert.match(html, /Chia đôi/);
  assert.match(html, />Mã</);
  assert.match(html, /Tính toán/);
  assert.match(html, /JSX/);
  assert.match(html, /MDX/);
  assert.match(html, /Kết quả/);
  assert.match(html, /Preview Canvas/);
  assert.match(html, /Footer Controls/);
  assert.match(html, /export const area = 5\.476;/);
});

test('StudioComponentWorkbench hides filter in stage, renders list view, and StudioFilterRibbon dedupes counts (plan-067)', () => {
  const sampleItems = [
    {
      id: 'vt',
      name: 'BookVariationTable',
      title: 'Bảng biến thiên hàm số',
      description: 'Hiển thị các khoảng đồng biến, nghịch biến.',
      categoryLabel: 'Toán học',
      syncTier: 'synced-100' as const,
      badges: ['fastcalc'],
    },
  ];
  const filterBar = h('div', { className: 'test-filter-bar' }, 'Filter Chips');

  const stageHtml = renderToStaticMarkup(
    h(StudioComponentWorkbench, {
      items: sampleItems,
      activeItemId: 'vt',
      onSelectItem: () => {},
      viewMode: 'stage',
      onViewModeChange: () => {},
      filterBar,
      renderStage: () => h('div', null, 'Stage Content'),
    }),
  );
  assert.doesNotMatch(stageHtml, /test-filter-bar/);
  assert.match(stageHtml, /Stage Content/);

  const gridHtml = renderToStaticMarkup(
    h(StudioComponentWorkbench, {
      items: sampleItems,
      activeItemId: 'vt',
      onSelectItem: () => {},
      viewMode: 'grid',
      onViewModeChange: () => {},
      filterBar,
      renderStage: () => h('div', null, 'Stage Content'),
    }),
  );
  assert.match(gridHtml, /test-filter-bar/);

  const listHtml = renderToStaticMarkup(
    h(StudioComponentWorkbench, {
      items: sampleItems,
      activeItemId: 'vt',
      onSelectItem: () => {},
      viewMode: 'list',
      onViewModeChange: () => {},
      filterBar,
      renderStage: () => h('div', null, 'Stage Content'),
    }),
  );
  assert.match(listHtml, /ws-workbench-list/);
  assert.match(listHtml, /BookVariationTable/);
  assert.match(listHtml, /test-filter-bar/);

  const ribbonHtml = renderToStaticMarkup(
    h(StudioFilterRibbon, {
      chips: [
        { id: 'all', label: 'Tất cả (48)', count: 48 },
        { id: 'math', label: 'Toán', count: 12 },
      ],
      activeChipId: 'all',
      onSelectChip: () => {},
    }),
  );
  assert.match(ribbonHtml, /<span>Tất cả \(48\)<\/span>/);
  assert.doesNotMatch(ribbonHtml, /Tất cả \(48\)<\/span><span[^>]*>48<\/span>/);
  assert.match(ribbonHtml, /<span>Toán<\/span><span[^>]*>12<\/span>/);
});

test('StudioCompilerWorkbench renders unified toolbar, split-pane editor/preview, reset & copy', () => {
  const html = renderToStaticMarkup(
    h(StudioCompilerWorkbench, {
      title: 'Remotion Compiler',
      statusText: 'LIVE COMPILED',
      statusTone: 'ok',
      modeTabs: [
        { id: 'live', label: 'Biên dịch trực tiếp' },
        { id: 'spec', label: 'Export Spec' },
      ],
      activeModeTab: 'live',
      editorFilename: 'scene-props.json',
      editorBadge: 'JSON + Remotion',
      editorSlot: h('textarea', { defaultValue: '{}' }),
      previewSlot: h('div', null, 'Live Player Preview'),
      onReset: () => {},
      onCopy: () => {},
    }),
  );

  assert.match(html, /data-studio-compiler-workbench/);
  assert.match(html, /Remotion Compiler/);
  assert.match(html, /LIVE COMPILED/);
  assert.match(html, /scene-props\.json/);
  assert.match(html, /Mẫu gốc/);
  assert.match(html, /Sao chép/);
  assert.match(html, /Live Player Preview/);
});

test('StudioLabWorkbench renders split-pane stage, transport bar, and 3-tab inspector', () => {
  const html = renderToStaticMarkup(
    h(StudioLabWorkbench, {
      title: 'Video Transitions Lab',
      countLabel: '20 hiệu ứng',
      stageSlot: h('div', null, 'Stage Canvas'),
      transportBar: h('div', null, 'Playhead 12/24f'),
      inspectorTabs: [
        { id: 'library', label: 'Thư viện' },
        { id: 'tuning', label: 'Tinh chỉnh' },
        { id: 'export', label: 'Mã nhúng' },
      ],
      activeInspectorTab: 'library',
      inspectorSlot: h('div', null, 'Preset List'),
    }),
  );

  assert.match(html, /data-studio-lab-workbench/);
  assert.match(html, /Video Transitions Lab/);
  assert.match(html, /20 hiệu ứng/);
  assert.match(html, /Stage Canvas/);
  assert.match(html, /Playhead 12\/24f/);
  assert.match(html, /Preset List/);
});

const TEMPLATES = TEMPLATE_CATALOG.flatMap((group) => group.templates.map((entry) => entry.id));
const shell = (props: Partial<StudioShellLayoutProps> = {}) =>
  renderToStaticMarkup(
    h(StudioShellLayout, {
      activeStudio: 'slidekit',
      activePillar: 'overview',
      onSelectPillar: () => {},
      examplesCount: 5,
      // Đưa vào ngược thứ tự: khung phải tự xếp theo danh mục.
      templateGroups: [...TEMPLATES].reverse().map((id) => ({ purpose: id, styles: [{ id: `${id}:modern`, themeId: 'modern' }] })),
      componentSlots: [
        { id: 'compute', count: 48 },
        { id: 'layouts', count: 25 },
        { id: 'primitives', count: 26 },
        { id: 'domains', count: 55 },
      ],
      activeThemeId: 'modern',
      onSelectTheme: () => {},
      children: h('p', null, 'Nội dung'),
      ...props,
    }),
  );
const sidebarOf = (html: string) => html.slice(html.indexOf('data-studio-region="sidebar"'), html.indexOf('class="ws-main"'));

test('Thanh bên xếp phần và 28 mẫu theo danh mục chung, với số đếm truyền vào', () => {
  const sidebar = sidebarOf(shell());
  const nav = [...sidebar.matchAll(/data-item-id="([^"]+)" data-item-group="nav"/g)].map((match) => match[1]);
  const wanted = ['overview', 'examples', 'domains', 'primitives', 'layouts', 'compute'];
  assert.deepEqual(nav.filter((id) => wanted.includes(id)), NAV_CATALOG.map((entry) => entry.id as string).filter((id) => wanted.includes(id)));

  const ids = [...sidebar.matchAll(/data-item-id="([^"]+)"/g)].map((match) => match[1]).filter((id) => TEMPLATES.some((t) => t === id));
  assert.equal(TEMPLATES.length, 28);
  assert.deepEqual(ids, TEMPLATES);
  for (const count of [5, 28, 55, 26, 25, 48]) assert.match(sidebar, new RegExp(`data-count="${count}"`));
});

test('Mẫu không có trong danh mục vẫn hiện, xếp vào nhóm unknown', () => {
  const html = shell({ templateGroups: [{ purpose: 'mau-la', label: 'Mẫu lạ', styles: [{ id: 'x', themeId: 'modern' }] }] });
  assert.match(html, /data-item-id="mau-la" data-item-group="unknown"/);
  assert.match(html, /Mẫu lạ/);
});

test('Ba studio cho ra cùng một khung, chỉ khác ở chỗ đánh dấu data-ws-varies', () => {
  const normalized = (['remotion', 'slidekit', 'mdxbook'] as const).map((studio: StudioId) =>
    shell({ activeStudio: studio })
      .replace(/data-studio-shell="\w+"/, '')
      .replace(/<div class="ws-brand-mark" data-ws-varies="studio">.*?<\/div>/, '')
      .replace(/<li[^>]*data-ws-varies="studio"[^>]*>.*?<\/li>/, '')
      .replace(/<nav[^>]*class="ws-switcher".*?<\/nav>/, ''),
  );
  assert.equal(normalized[1], normalized[0]);
  assert.equal(normalized[2], normalized[0]);
});

test('Mỗi vùng của khung mang data-studio-region', () => {
  const html = shell({
    activePillar: 'components',
    filterRibbon: h(StudioCatalogFilter, { catalog: 'domains', counts: {}, activeChipId: 'all', onSelectChip: () => {} }),
    inspectorOpen: true,
    onToggleInspector: () => {},
    inspectorProps: { open: true, activeTab: 'props', onTabChange: () => {} },
  });
  for (const region of ['sidebar', 'topbar', 'filter', 'stage', 'inspector', 'statusbar']) {
    assert.equal(html.split(`data-studio-region="${region}"`).length - 1, 1, region);
  }
});

test('Chân trang chỉ ghi số đếm thật, không tự nhận đạt chuẩn', () => {
  const html = shell();
  assert.doesNotMatch(html, /WCAG|100%/);
  assert.match(html, /data-item-id="domains" data-item-group="totals" data-count="55"/);
});

test('Ô theme: bốn theme khác nhau ở cả nền lẫn cặp nền và màu nhấn', () => {
  const pairs = CANONICAL_THEME_SWATCHES.map((theme) => `${theme.backgroundHex}|${theme.swatchHex}`);
  assert.equal(new Set(pairs).size, 4);
  const [modern, blueprint] = ['modern', 'blueprint'].map((id) => CANONICAL_THEME_SWATCHES.find((theme) => theme.id === id)!);
  assert.notEqual(modern.backgroundHex, blueprint.backgroundHex);
  assert.notEqual(modern.texture, blueprint.texture);
});

test('Bộ lọc danh mục: "Tất cả" bằng tổng các nhóm, nhóm rỗng không hiện', () => {
  const html = renderToStaticMarkup(
    h(StudioCatalogFilter, { catalog: 'domains', counts: { math: 3, physics: 2, chemistry: 0 }, activeChipId: 'all', onSelectChip: () => {} }),
  );
  assert.match(html, /data-item-id="all"[^>]*data-count="5"/);
  assert.doesNotMatch(html, /data-item-id="chemistry"/);
});

test('Tổng quan chỉ liệt kê mẫu studio đang có', () => {
  const html = renderToStaticMarkup(
    h(StudioOverview, {
      studio: 'mdxbook',
      counts: { examples: 1, domains: 2, primitives: 3, layouts: 4, compute: 5 },
      templateIds: TEMPLATES.slice(0, 2),
      onOpenSection: () => {},
      onOpenTemplate: () => {},
    }),
  );
  assert.equal(html.match(/ws-flow-item/g)?.length, 2);
});

test('Bốn trạng thái có câu tiếng Việt và vai trò phù hợp', () => {
  const texts = { loading: 'Đang tải', empty: 'Chưa có mục nào', error: 'Không mở được', 'not-found': 'Không tìm thấy' } as const;
  for (const [kind, text] of Object.entries(texts)) {
    const html = renderToStaticMarkup(h(StudioStateView, { kind: kind as keyof typeof texts }));
    assert.match(html, new RegExp(text));
    assert.match(html, kind === 'error' ? /role="alert"/ : /role="status"/);
  }
});

test('Tìm không phân biệt dấu, chữ hoa và thứ tự từ', () => {
  assert.ok(matchesQuery('dinh nghia', ['Định nghĩa khái niệm']));
  assert.ok(matchesQuery('nghĩa ĐỊNH', ['Định nghĩa khái niệm']));
  assert.ok(!matchesQuery('dinh ly', ['Định nghĩa khái niệm']));
});
