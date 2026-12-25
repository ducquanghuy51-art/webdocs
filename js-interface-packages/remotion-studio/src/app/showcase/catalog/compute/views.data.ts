import type {RawShowcaseItem} from '../../types';

const demos = () => import('./views.demos');

export const COMPUTE_VIEWS_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'compute-fast-scene-view',
    order: 3140,
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/compute',
    name: 'FastSceneView',
    filePath: 'src/lib/compute/views/fast-scene-view.tsx',
    summary: 'Component chuẩn render SceneIR từ 12 gói js-compute-packages qua @webdocs/scene-renderer.',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    loadDemo: () => demos().then((m) => m.FastSceneViewDemo),
    usageCode: `<FastSceneView scene={scene} durationFrames={60} />`,
    props: [
      {name: 'scene', type: 'SceneIR', defaultValue: 'required', description: 'SceneIR đầu ra từ gói fast*.'},
      {name: 'durationFrames', type: 'number', defaultValue: '30', description: 'Thời lượng playback tính theo frame.'},
    ],
  },
  {
    id: 'compute-fast-table-view',
    order: 3150,
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/compute',
    name: 'FastTableView',
    filePath: 'src/lib/compute/views/fast-table-view.tsx',
    summary: 'Component chuẩn hiển thị bảng dữ liệu thống kê FastTableData đồng bộ 3 studio.',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    loadDemo: () => demos().then((m) => m.FastTableViewDemo),
    usageCode: `<FastTableView data={tableData} />`,
    props: [
      {name: 'data', type: 'FastTableData', defaultValue: 'required', description: 'Dữ liệu bảng chuẩn hóa từ @webdocs/scene-renderer.'},
      {name: 'compact', type: 'boolean', defaultValue: 'false', description: 'Chế độ thu gọn mật độ dòng.'},
    ],
  },
];
