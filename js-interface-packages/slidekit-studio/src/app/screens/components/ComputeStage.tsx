import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import { FastSceneView } from '../../../lib/compute/views/fast-scene-view';
import { FastTableView } from '../../../lib/compute/views/fast-table-view';
import { SlideThemeProvider } from '../../../lib/slide/themes';

export interface ComputeStageProps {
  readonly itemId: string;
  readonly activeThemeId: CanonicalShellThemeId;
}

export function ComputeStage({ itemId, activeThemeId }: ComputeStageProps) {
  const sampleStyle =
    activeThemeId === 'blueprint'
      ? 'blueprint-studio'
      : activeThemeId === 'modern' || activeThemeId === 'chalkboard'
        ? 'obsidian-kinetic'
        : 'academic-editorial';
  return (
    <SlideThemeProvider theme={activeThemeId}>
      <div className="p-4 max-w-3xl mx-auto">
        {itemId === 'FastSceneView' ? (
          <FastSceneView
            style={sampleStyle}
            ariaLabel="Minh họa FastSceneView"
            svg={`<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sample SceneIR">
              <rect x="0" y="0" width="640" height="280" rx="12" fill="none" />
              <g stroke="currentColor" stroke-opacity="0.12" stroke-width="1">
                <line x1="60" y1="60" x2="600" y2="60" /><line x1="60" y1="120" x2="600" y2="120" />
                <line x1="60" y1="180" x2="600" y2="180" /><line x1="60" y1="240" x2="600" y2="240" />
                <line x1="160" y1="30" x2="160" y2="250" /><line x1="280" y1="30" x2="280" y2="250" />
                <line x1="400" y1="30" x2="400" y2="250" /><line x1="520" y1="30" x2="520" y2="250" />
              </g>
              <line x1="60" y1="200" x2="600" y2="200" stroke="#64748b" stroke-width="1.5" />
              <line x1="280" y1="30" x2="280" y2="250" stroke="#64748b" stroke-width="1.5" />
              <path d="M 80 230 Q 180 60 280 140 T 480 60 T 590 120" fill="none" stroke="#2563eb" stroke-width="3" />
              <circle cx="280" cy="140" r="5" fill="#dc2626" />
              <circle cx="480" cy="60" r="5" fill="#059669" />
              <text x="80" y="34" fill="#334155" font-family="ui-monospace, monospace" font-size="13" font-weight="600">SceneIR · f(x) = x³ − 3x (fastcalc → UnifiedSceneView)</text>
              <text x="488" y="54" fill="#059669" font-family="ui-sans-serif, sans-serif" font-size="12" font-weight="600">Cực trị</text>
            </svg>`}
          />
        ) : (
          <FastTableView
            style={sampleStyle}
            data={{
              headers: ['Chỉ số', 'Trung bình', 'Độ lệch chuẩn', 'Ghi chú'],
              alignments: ['left', 'right', 'right', 'left'],
              rows: [
                ['X (Điểm Toán)', '7.45', '1.12', 'Phân phối gần chuẩn'],
                ['Y (Điểm Lý)', '7.10', '1.35', 'Độ phân tán cao hơn'],
                ['Z (Điểm Hóa)', '7.62', '0.98', 'Tập trung quanh trung vị'],
              ],
              caption: 'Bảng thống kê mẫu từ faststats → FastTableView',
            }}
          />
        )}
      </div>
    </SlideThemeProvider>
  );
}
