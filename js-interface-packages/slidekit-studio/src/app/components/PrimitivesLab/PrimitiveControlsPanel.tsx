import { Play, RotateCcw } from 'lucide-react';
import {
  getAnimationGroups,
  type AnimationName,
  type BentoLayoutPreset,
  type CalloutSemanticKind,
  type MediaMaskShape,
  type PrimitiveRegistryEntry,
  type SumiInkVariant,
} from '../../../lib';
import { STUDIO_DATASET_PRESETS, type StudioDatasetPresetId } from './labUtils';

export interface PrimitiveControlsPanelProps {
  entry: PrimitiveRegistryEntry<any>;
  datasetPreset: StudioDatasetPresetId;
  onDatasetPresetChange: (preset: StudioDatasetPresetId) => void;
  propOverrides: Record<string, unknown>;
  onPropChange: (key: string, value: unknown) => void;
  onResetProps: () => void;
  stepSync: boolean;
  onStepSyncChange: (checked: boolean) => void;
  pairedAnimation: '' | AnimationName;
  onPairedAnimationChange: (value: '' | AnimationName) => void;
  playbackRate: number;
  onPlaybackRateChange: (rate: number) => void;
  onReplayMotion: () => void;
}

const ANIMATION_GROUPS = getAnimationGroups();
const SPEED_OPTIONS = [0.25, 0.5, 1];

export function PrimitiveControlsPanel({
  entry,
  datasetPreset,
  onDatasetPresetChange,
  propOverrides,
  onPropChange,
  onResetProps,
  stepSync,
  onStepSyncChange,
  pairedAnimation,
  onPairedAnimationChange,
  playbackRate,
  onPlaybackRateChange,
  onReplayMotion,
}: PrimitiveControlsPanelProps) {
  const effective: Record<string, any> = { ...entry.defaultProps, ...propOverrides };

  const renderSegButtons = <T extends string | number>(
    label: string,
    propKey: string,
    options: Array<{ value: T; label: string }>,
    fallback: T,
  ) => {
    const current = (effective[propKey] ?? fallback) as T;
    return (
      <div className="space-y-1.5">
        <span className="block text-[11.5px] font-medium text-zinc-700">{label}</span>
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${Math.min(4, options.length)}, minmax(0, 1fr))` }}
        >
          {options.map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => onPropChange(propKey, opt.value)}
              aria-pressed={current === opt.value}
              className={`h-7 rounded-md border text-[11px] font-medium transition-colors ${
                current === opt.value
                  ? 'border-zinc-900 bg-zinc-900 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header + Reset */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold text-zinc-900 truncate">{entry.title}</h3>
          <p className="text-[11px] font-mono text-zinc-500 truncate mt-0.5">
            &lt;{entry.componentName} /&gt;
          </p>
        </div>
        <button
          type="button"
          onClick={onResetProps}
          className="h-7 px-2 rounded-md border border-zinc-200 bg-white text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 inline-flex items-center gap-1 shrink-0"
        >
          <RotateCcw className="w-3 h-3" />
          Mặc định
        </button>
      </div>

      {/* Dataset Preset Selector */}
      <div className="pt-3 border-t border-zinc-200 space-y-2">
        <span className="block text-[12px] font-semibold text-zinc-900">
          Bộ Dữ liệu Mẫu (Tiếng Việt)
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {STUDIO_DATASET_PRESETS.map((ds) => (
            <button
              key={ds.id}
              type="button"
              onClick={() => onDatasetPresetChange(ds.id)}
              aria-pressed={datasetPreset === ds.id}
              className={`h-7 rounded-md border text-[11px] font-medium transition-colors ${
                datasetPreset === ds.id
                  ? 'border-zinc-900 bg-zinc-900 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              {ds.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Primitive-Specific Live Props */}
      <div className="pt-3 border-t border-zinc-200 space-y-3">
        <span className="block text-[12px] font-semibold text-zinc-900">
          Thuộc tính Trực tiếp (Live Props)
        </span>

        {typeof effective.title === 'string' && (
          <div className="space-y-1">
            <label htmlFor="studio-prop-title" className="block text-[11.5px] font-medium text-zinc-700">
              Tiêu đề (title)
            </label>
            <input
              id="studio-prop-title"
              type="text"
              value={String(effective.title)}
              onChange={(e) => onPropChange('title', e.target.value)}
              className="w-full h-8 px-2.5 rounded-md border border-zinc-200 bg-white text-[12px] text-zinc-900 focus:outline-none focus:border-zinc-900"
            />
          </div>
        )}

        {entry.id === 'math-block' && (
          <div className="space-y-1">
            <label htmlFor="studio-prop-formula" className="block text-[11.5px] font-medium text-zinc-700">
              Biểu thức KaTeX (formula)
            </label>
            <textarea
              id="studio-prop-formula"
              rows={2}
              value={String(effective.formula ?? '')}
              onChange={(e) => onPropChange('formula', e.target.value)}
              className="w-full p-2 rounded-md border border-zinc-200 bg-white font-mono text-[11.5px] text-zinc-900 focus:outline-none focus:border-zinc-900"
            />
          </div>
        )}

        {entry.id === 'code-block' && (
          <div className="space-y-1">
            <label htmlFor="studio-prop-hl" className="block text-[11.5px] font-medium text-zinc-700">
              Dòng nhấn sáng (highlightLines)
            </label>
            <input
              id="studio-prop-hl"
              type="text"
              value={String(effective.highlightLines ?? '2-4')}
              onChange={(e) => onPropChange('highlightLines', e.target.value)}
              className="w-full h-8 px-2.5 rounded-md border border-zinc-200 bg-white font-mono text-[12px] text-zinc-900 focus:outline-none focus:border-zinc-900"
            />
          </div>
        )}

        {entry.id === 'diff-code-block' &&
          renderSegButtons(
            'Chế độ Diff (mode)',
            'mode',
            [
              { value: 'unified', label: 'Unified' },
              { value: 'split', label: 'Split' },
            ],
            'unified',
          )}

        {entry.id === 'step-item' &&
          renderSegButtons(
            'Chế độ hiển thị bước (mode)',
            'mode',
            [
              { value: 'highlight', label: 'Highlight' },
              { value: 'fade', label: 'Fade' },
              { value: 'dim', label: 'Dim' },
            ],
            'highlight',
          )}

        {entry.id === 'bar-chart-block' && (
          <>
            {renderSegButtons(
              'Hướng cột (orientation)',
              'orientation',
              [
                { value: 'vertical', label: 'Vertical' },
                { value: 'horizontal', label: 'Horizontal' },
              ],
              'vertical',
            )}
            {renderSegButtons(
              'Kiểu cột (variant)',
              'variant',
              [
                { value: 'grouped', label: 'Grouped' },
                { value: 'stacked', label: 'Stacked' },
              ],
              'grouped',
            )}
          </>
        )}

        {entry.id === 'line-area-chart' && (
          <>
            {renderSegButtons(
              'Đường cong (curve)',
              'curve',
              [
                { value: 'smooth', label: 'Smooth' },
                { value: 'linear', label: 'Linear' },
              ],
              'smooth',
            )}
            <label className="flex items-center gap-2 text-[12px] text-zinc-700 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(effective.showArea ?? true)}
                onChange={(e) => onPropChange('showArea', e.target.checked)}
                className="rounded border-zinc-300"
              />
              Hiển thị miền gradient dưới đường
            </label>
          </>
        )}

        {entry.id === 'donut-gauge-ring' &&
          renderSegButtons(
            'Chế độ vòng (mode)',
            'mode',
            [
              { value: 'donut', label: 'Donut 360°' },
              { value: 'gauge', label: 'Gauge 180°' },
            ],
            'donut',
          )}

        {entry.id === 'scatter-plot-matrix' && (
          <label className="flex items-center gap-2 text-[12px] text-zinc-700 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(effective.showRegression ?? true)}
              onChange={(e) => onPropChange('showRegression', e.target.checked)}
              className="rounded border-zinc-300"
            />
            Đường hồi quy tuyến tính OLS &amp; R²
          </label>
        )}

        {entry.id === 'data-table-block' && (
          <label className="flex items-center gap-2 text-[12px] text-zinc-700 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(effective.compact ?? false)}
              onChange={(e) => onPropChange('compact', e.target.checked)}
              className="rounded border-zinc-300"
            />
            Chế độ bảng gọn (compact)
          </label>
        )}

        {entry.id === 'hierarchy-tree-graph' &&
          renderSegButtons(
            'Kiểu dây nối (edgeStyle)',
            'edgeStyle',
            [
              { value: 'bezier', label: 'Bezier' },
              { value: 'orthogonal', label: 'Orthogonal' },
            ],
            'bezier',
          )}

        {entry.id === 'timeline-rail' &&
          renderSegButtons(
            'Hướng trục (orientation)',
            'orientation',
            [
              { value: 'horizontal', label: 'Horizontal' },
              { value: 'vertical', label: 'Vertical' },
            ],
            'horizontal',
          )}

        {entry.id === 'media-mask-frame' && (
          <div className="space-y-1">
            <label htmlFor="studio-prop-shape" className="block text-[11.5px] font-medium text-zinc-700">
              Hình mặt nạ (shape)
            </label>
            <select
              id="studio-prop-shape"
              value={String(effective.shape ?? 'arch')}
              onChange={(e) => onPropChange('shape', e.target.value as MediaMaskShape)}
              className="w-full h-8 px-2 rounded-md border border-zinc-200 bg-white text-[12px] text-zinc-800"
            >
              <option value="arch">Arch (Vòm kiến trúc)</option>
              <option value="rounded">Rounded (Bo góc chuẩn)</option>
              <option value="chamfer">Chamfer (Vát góc CAD)</option>
              <option value="diagonal">Diagonal (Cắt chéo)</option>
              <option value="circle">Circle (Tròn 1:1)</option>
            </select>
          </div>
        )}

        {entry.id === 'device-mockup-frame' &&
          renderSegButtons(
            'Thiết bị (device)',
            'device',
            [
              { value: 'browser', label: 'Browser' },
              { value: 'laptop', label: 'Laptop' },
              { value: 'phone', label: 'Phone' },
              { value: 'tablet', label: 'Tablet' },
            ],
            'browser',
          )}

        {entry.id === 'callout-box' && (
          <div className="space-y-1">
            <label htmlFor="studio-prop-callout" className="block text-[11.5px] font-medium text-zinc-700">
              Ngữ nghĩa (kind)
            </label>
            <select
              id="studio-prop-callout"
              value={String(effective.kind ?? 'definition')}
              onChange={(e) => onPropChange('kind', e.target.value as CalloutSemanticKind)}
              className="w-full h-8 px-2 rounded-md border border-zinc-200 bg-white text-[12px] text-zinc-800"
            >
              <option value="definition">Definition</option>
              <option value="intuition">Intuition</option>
              <option value="insight">Insight</option>
              <option value="warning">Warning</option>
              <option value="note">Note</option>
            </select>
          </div>
        )}

        {entry.id === 'quote-pull-block' &&
          renderSegButtons(
            'Căn lề (align)',
            'align',
            [
              { value: 'left', label: 'Left' },
              { value: 'center', label: 'Center' },
            ],
            'left',
          )}

        {entry.id === 'sumi-ink-annotation' &&
          renderSegButtons<SumiInkVariant>(
            'Nét bút Sumi-e (variant)',
            'variant',
            [
              { value: 'underline', label: 'Underline' },
              { value: 'circle', label: 'Circle' },
              { value: 'bracket', label: 'Bracket' },
              { value: 'highlight', label: 'Wash' },
            ],
            'underline',
          )}

        {entry.id === 'liquid-glass-panel' && (
          <label className="flex items-center gap-2 text-[12px] text-zinc-700 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(effective.shimmer ?? true)}
              onChange={(e) => onPropChange('shimmer', e.target.checked)}
              className="rounded border-zinc-300"
            />
            Bật tia quét LiquidGlass Shimmer
          </label>
        )}

        {entry.id === 'bento-showcase-grid' && (
          <div className="space-y-1">
            <label htmlFor="studio-prop-bento" className="block text-[11.5px] font-medium text-zinc-700">
              Bố cục Bento (preset)
            </label>
            <select
              id="studio-prop-bento"
              value={String(effective.preset ?? 'hero-left')}
              onChange={(e) => onPropChange('preset', e.target.value as BentoLayoutPreset)}
              className="w-full h-8 px-2 rounded-md border border-zinc-200 bg-white text-[12px] text-zinc-800"
            >
              <option value="hero-left">Hero Left (1 lớn + 2 nhỏ)</option>
              <option value="top-banner">Top Banner (1 dải + 3 ô)</option>
              <option value="four-quad">Four Quad (2×2 cân đối)</option>
              <option value="asymmetric-5">Asymmetric 5 (Bất đối xứng)</option>
            </select>
          </div>
        )}

        {entry.id === 'architecture-node-canvas' && (
          <label className="flex items-center gap-2 text-[12px] text-zinc-700 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(effective.showSignalPulses ?? true)}
              onChange={(e) => onPropChange('showSignalPulses', e.target.checked)}
              className="rounded border-zinc-300"
            />
            Xung tín hiệu chuyển động trên bus
          </label>
        )}

        {entry.supportsStepSync && (
          <label className="flex items-center gap-2 text-[12px] text-zinc-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={stepSync}
              onChange={(e) => onStepSyncChange(e.target.checked)}
              className="rounded border-zinc-300"
            />
            Đồng bộ nổi bật theo StepContext
          </label>
        )}
      </div>

      {/* Animation Engine v2 Pairing (42 Presets) */}
      <div className="pt-3 border-t border-zinc-200 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-semibold text-zinc-900">
            Animation Engine v2 (42 Presets)
          </span>
          <button
            type="button"
            onClick={onReplayMotion}
            className="h-6 px-2 rounded border border-zinc-200 bg-white text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 inline-flex items-center gap-1"
          >
            <Play className="w-3 h-3" />
            Replay
          </button>
        </div>

        <select
          aria-label="Chọn hiệu ứng Animation Engine v2"
          value={pairedAnimation}
          onChange={(e) => {
            onPairedAnimationChange(e.target.value as '' | AnimationName);
            onReplayMotion();
          }}
          className="w-full h-8 px-2 rounded-md border border-zinc-200 bg-white text-[12px] text-zinc-800 focus:outline-none focus:border-zinc-900"
        >
          <option value="">Không bọc MotionBlock (Mặc định)</option>
          {ANIMATION_GROUPS.map((group) => (
            <optgroup key={group.phase.id} label={group.phase.label}>
              {group.presets.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.name} ({preset.defaultDurationMs}ms)
                </option>
              ))}
            </optgroup>
          ))}
        </select>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11.5px] text-zinc-600">Tốc độ phát (Slow-Mo)</span>
          <div className="flex items-center gap-1">
            {SPEED_OPTIONS.map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => {
                  onPlaybackRateChange(rate);
                  onReplayMotion();
                }}
                aria-pressed={playbackRate === rate}
                className={`h-6 px-2 rounded border text-[11px] font-mono tabular-nums ${
                  playbackRate === rate
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
