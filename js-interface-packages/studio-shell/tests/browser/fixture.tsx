/**
 * App thử của khung: một bộ dữ liệu giả cho mỗi studio, đổi màn bằng tham số trên URL.
 * ?studio=slidekit&screen=template&dark=1&inspector=1
 */
import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  FILTER_CATALOGS,
  StudioCatalogFilter,
  StudioCompilerWorkbench,
  StudioComponentWorkbench,
  StudioExampleDetailView,
  StudioExamplesGallery,
  StudioLabWorkbench,
  StudioOverview,
  StudioShellLayout,
  StudioStateView,
  StudioTemplateWorkbench,
  StudioViewportControls,
  STUDIO_VIEWPORTS,
  templateEntry,
  type CanonicalShellThemeId,
  type ComponentSlotId,
  type StudioId,
  type StudioInspectorTab,
  type StudioPillarId,
  type StudioViewMode,
  type StudioWorkbenchItem,
} from '../../src/index.js';

const query = new URLSearchParams(location.search);
const studio = (query.get('studio') ?? 'slidekit') as StudioId;
const start = query.get('screen') ?? 'overview';

const TEMPLATE_IDS = FILTER_CATALOGS.templates.flatMap((group) => group.templates.map((entry) => entry.id));
const PREFIX = { remotion: 'Video', slidekit: 'Slide', mdxbook: 'Book' }[studio];
const COUNTS = { examples: 24, domains: 55, primitives: 26, layouts: 25, compute: 48 };
const THEMES: readonly CanonicalShellThemeId[] = ['editorial', 'modern', 'blueprint', 'chalkboard'];

const TITLES = [
  'Bảng biến thiên hàm số bậc bốn trùng phương',
  'Đường tròn lượng giác',
  'Mạch điện một chiều',
  'Phân tử nước và liên kết hidro',
  'Cây nhị phân tìm kiếm',
  'Biểu đồ hộp',
];
const ITEMS: readonly StudioWorkbenchItem[] = FILTER_CATALOGS.domains.flatMap((subject, s) =>
  [0, 1, 2].map((n) => {
    const index = s * 3 + n;
    return {
      id: `item-${index}`,
      name: `${PREFIX}VariationTableFigure${index}`,
      title: TITLES[index % TITLES.length],
      description: 'Nhập biểu thức, khung tự tính các mốc, dấu đạo hàm và chiều biến thiên.',
      group: subject.id,
      categoryLabel: subject.labelVi,
      syncTier: index % 5 === 4 ? 'studio-native' : 'synced-100',
      badges: ['fastcalc'],
      preview: index === 2 ? <Broken /> : <Figure height={132} />,
    };
  }),
);

function Broken(): ReactNode {
  throw new Error('Thiếu dữ liệu `resistors`');
}

function Figure({ height = 320 }: { readonly height?: number }) {
  return (
    <svg viewBox="0 0 320 132" height={height} width="100%" role="img" aria-label="Đồ thị mẫu" style={{ display: 'block', background: '#fff' }}>
      <path d="M20 112H300M40 16V120" stroke="#444" />
      <path d="M44 100C100 -30 150 190 284 28" stroke="#0369a1" strokeWidth="2.5" fill="none" />
    </svg>
  );
}

let healed = false;
Object.assign(window, { healFixture: () => (healed = true) });

function FailsOnce() {
  if (!healed) throw new Error('Không đọc được dữ liệu mẫu');
  return <p>Đã mở lại</p>;
}

function App() {
  const [pillar, setPillar] = useState<StudioPillarId>(
    ({ example: 'examples', template: 'templates', overview: 'overview', examples: 'examples', lab: 'lab', compiler: 'lab' } as const)[start] ??
      'components',
  );
  const [slot, setSlot] = useState<ComponentSlotId>('domains');
  const [template, setTemplate] = useState('concept-definition');
  const [theme, setTheme] = useState<CanonicalShellThemeId>('modern');
  const [dark, setDark] = useState(query.get('dark') === '1');
  const [dev, setDev] = useState(false);
  const [inspector, setInspector] = useState(query.get('inspector') === '1');
  const [tab, setTab] = useState<StudioInspectorTab>('schema');
  const [mode, setMode] = useState<StudioViewMode>(start === 'stage' ? 'stage' : start === 'list' ? 'list' : 'grid');
  const [item, setItem] = useState('item-0');
  const [chip, setChip] = useState('all');
  const [text, setText] = useState('');
  const [deck, setDeck] = useState(start === 'example');
  const [lab, setLab] = useState(start === 'compiler' ? 'compiler' : 'motion');
  const [viewport, setViewport] = useState<string>(STUDIO_VIEWPORTS[studio][0].id);

  const footer = (
    <>
      <span>{{ remotion: 'Khung 48 / 240', slidekit: 'Bước 2 / 5', mdxbook: 'Trang 3 / 12' }[studio]}</span>
      <button type="button" className="ws-btn ws-btn-outline">
        Phát tiếp
      </button>
    </>
  );
  const snippets = { mdx: `<${PREFIX}Figure x="1" />`, jsx: `export const Demo = () => <${PREFIX}Figure x={1} />;` };

  const screens: Record<string, () => ReactNode> = {
    overview: () => (
      <StudioOverview
        studio={studio}
        counts={COUNTS}
        templateIds={TEMPLATE_IDS}
        onOpenSection={(id) => (id === 'examples' ? setPillar('examples') : (setSlot(id), setPillar('components')))}
        onOpenTemplate={(id) => (setTemplate(id), setPillar('templates'))}
      />
    ),
    examples: () =>
      deck ? (
        <StudioExampleDetailView
          title="Tích phân Gauss: diện tích dưới đường cong chuẩn và cách ước lượng"
          onBack={() => setDeck(false)}
          badges={['fastcalc', 'faststats']}
          metaText="6 trang"
          hasNext
          onPrev={() => {}}
          onNext={() => {}}
          codeSources={{ compute: `import { integrate } from 'fastcalc';\n\nexport const area = integrate('exp(-x^2)', -3, 3); // xấp xỉ 1,7724\n`.repeat(12), mdx: '# Tích phân' }}
          stageFooter={footer}
        >
          <Figure />
        </StudioExampleDetailView>
      ) : (
        <StudioExamplesGallery
          subtitle="Bài hoàn chỉnh kèm mã nguồn."
          maxVisible={12}
          onLoadMore={() => {}}
          items={Array.from({ length: 24 }, (_, n) => ({
            id: `ex-${n}`,
            title: TITLES[n % TITLES.length],
            description: 'Từ bài toán thực tế tới lời giải từng bước, kèm câu hỏi ôn tập.',
            mediumLabel: { remotion: 'Video', slidekit: 'Bộ slide', mdxbook: 'Sách' }[studio],
            themeBadge: THEMES[n % 4],
            metaLabel: `${n + 4} trang`,
            category: ['Toán', 'Vật lý', 'Tin học'][n % 3],
            tags: ['fastcalc', 'fastgeo'],
            problem: n === 3 ? 'Tệp book.json thiếu trường title' : undefined,
            onSelect: () => setDeck(true),
          }))}
        />
      ),
    templates: () => (
      <StudioTemplateWorkbench
        purpose={template}
        title={template}
        themeId={theme}
        componentName={`${PREFIX}${templateEntry(template)?.technicalName.replace(/\W/g, '')}Template`}
        description="Nêu định nghĩa, điều kiện áp dụng và một ví dụ ngắn."
        mdxSnippet={snippets.mdx}
        jsxSnippet={snippets.jsx}
        stageFooter={footer}
      >
        <Figure />
      </StudioTemplateWorkbench>
    ),
    components: () => {
      if (start === 'not-found') return <StudioStateView kind="not-found" detail="Mã “abc” không có trong danh mục." />;
      if (start === 'loading') return <StudioStateView kind="loading" />;
      if (start === 'crash') return <FailsOnce />;
      const shown = ITEMS.filter((entry) => (chip === 'all' || entry.group === chip) && entry.title.includes(text));
      return (
        <StudioComponentWorkbench
          items={shown}
          activeItemId={item}
          onSelectItem={setItem}
          viewMode={mode}
          onViewModeChange={setMode}
          getSnippets={() => snippets}
          stageFooter={footer}
          filterBar={
            <StudioCatalogFilter
              catalog="domains"
              counts={Object.fromEntries(FILTER_CATALOGS.domains.map((entry) => [entry.id, 3]))}
              activeChipId={chip}
              onSelectChip={setChip}
              query={text}
              onQueryChange={setText}
              viewMode={mode}
              onViewModeChange={setMode}
            />
          }
          renderStage={(entry) => (entry.id === 'item-2' ? <Broken /> : <Figure />)}
        />
      );
    },
    lab: () =>
      lab === 'compiler' ? (
        <StudioCompilerWorkbench
          title="Trình biên dịch"
          statusText="Lỗi ở dòng 4"
          statusTone="error"
          modeTabs={[{ id: 'live', label: 'Trực tiếp' }, { id: 'spec', label: 'Đặc tả' }]}
          onReset={() => {}}
          onCopy={() => {}}
          editorFilename="bai-hoc.mdx"
          editorBadge="MDX"
          editorSlot={<textarea aria-label="Mã MDX" defaultValue={'# Đạo hàm\n\n<Figure />'} />}
          editorError="Dòng 4: thẻ <Figure> chưa đóng"
          previewSlot={<Figure />}
          previewFooter={<span>3 khối</span>}
        />
      ) : (
        <StudioLabWorkbench
          title="Chuyển động"
          countLabel="20 hiệu ứng"
          stageSlot={<Figure />}
          transportBar={footer}
          inspectorTabs={[{ id: 'library', label: 'Thư viện' }, { id: 'tuning', label: 'Tinh chỉnh' }]}
          inspectorSlot={<p>Chọn một hiệu ứng.</p>}
        />
      ),
  };

  return (
    <StudioShellLayout
      activeStudio={studio}
      activePillar={pillar}
      onSelectPillar={setPillar}
      examplesCount={COUNTS.examples}
      templateGroups={TEMPLATE_IDS.map((id) => ({ purpose: id, styles: THEMES.map((themeId) => ({ id: `${id}:${themeId}`, themeId })) }))}
      activeTemplateId={`${template}:${theme}`}
      onSelectTemplate={(id, themeId) => {
        setTemplate(id.split(':')[0]);
        setTheme(themeId as CanonicalShellThemeId);
        setPillar('templates');
      }}
      componentSlots={(['domains', 'primitives', 'layouts', 'compute'] as const).map((id) => ({ id, count: COUNTS[id] }))}
      activeComponentSlot={slot}
      onSelectComponentSlot={(id) => (setSlot(id), setPillar('components'))}
      labItems={[{ id: 'motion', label: 'Chuyển động' }, { id: 'compiler', label: 'Trình biên dịch' }]}
      activeLabId={lab}
      onSelectLab={(id) => (setLab(id), setPillar('lab'))}
      devMode={dev}
      onToggleDevMode={setDev}
      shellDark={dark}
      onToggleShellDark={() => setDark(!dark)}
      activeThemeId={theme}
      onSelectTheme={(id) => id !== 'book' && setTheme(id)}
      itemTitle={pillar === 'components' && mode === 'stage' ? ITEMS.find((entry) => entry.id === item)?.title : undefined}
      viewportControls={<StudioViewportControls studio={studio} activeId={viewport as never} onSelect={setViewport} />}
      inspectorOpen={inspector}
      onToggleInspector={() => setInspector(!inspector)}
      inspectorProps={{
        open: inspector,
        activeTab: tab,
        onTabChange: setTab,
        propsPanel: <p>Biểu thức</p>,
        codeTitle: 'Cú pháp MDX',
        codeText: snippets.mdx,
        schemaRows: [
          { name: 'expression', type: 'string', required: true, description: 'Biểu thức theo x, ví dụ x^4 - 2x^2.' },
          { name: 'domain', type: 'readonly [number, number]', description: 'Khoảng cần khảo sát.' },
        ],
      }}
      searchItems={ITEMS.map((entry) => ({ id: entry.id, title: `${entry.title} ${entry.id.slice(5)}`, category: entry.categoryLabel, onSelect: () => (setItem(entry.id), setMode('stage'), setPillar('components')) }))}
    >
      {screens[pillar]()}
    </StudioShellLayout>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
