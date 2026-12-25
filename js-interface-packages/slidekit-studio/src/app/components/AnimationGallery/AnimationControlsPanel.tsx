import { RotateCcw } from 'lucide-react';
import {
  ANIMATION_EASING_CURVES,
  DEFAULT_ANIMATION_ACCENT,
  type AnimationDirection,
  type AnimationEasingId,
  type AnimationPreset,
  type AnimationRuntimeConfig,
  type AnimationTrigger,
} from '../../../lib';
import { ANIMATION_ACCENT_SWATCHES } from './galleryUtils';

export interface AnimationControlsPanelProps {
  preset: AnimationPreset;
  config: AnimationRuntimeConfig;
  trigger: AnimationTrigger;
  onChange: (next: AnimationRuntimeConfig) => void;
  onTriggerChange: (next: AnimationTrigger) => void;
  onReset: () => void;
  onReplayPreview: () => void;
}

const DIRECTION_OPTIONS: Array<{ id: AnimationDirection; label: string }> = [
  { id: 'auto', label: 'Auto' },
  { id: 'up', label: 'Lên' },
  { id: 'down', label: 'Xuống' },
  { id: 'left', label: 'Trái' },
  { id: 'right', label: 'Phải' },
  { id: 'center', label: 'Tâm' },
];

const EASING_OPTIONS: Array<{ id: AnimationEasingId; label: string }> = [
  { id: 'default', label: 'Preset mặc định' },
  { id: 'apple-quint', label: 'Apple Quintic' },
  { id: 'cinema-expo', label: 'Cinema Expo' },
  { id: 'spring-snappy', label: 'Spring Snappy' },
  { id: 'spring-silky', label: 'Spring Silky' },
];

const TRIGGER_OPTIONS: Array<{ id: AnimationTrigger; label: string }> = [
  { id: 'on-mount', label: 'On Mount' },
  { id: 'on-step', label: 'On Step' },
  { id: 'after-previous', label: 'After Prev' },
  { id: 'with-previous', label: 'With Prev' },
  { id: 'hover', label: 'Hover' },
  { id: 'loop', label: 'Loop' },
];

function AnimationEasingCurveGraph({
  effectiveEasingId,
}: {
  effectiveEasingId: Exclude<AnimationEasingId, 'default'>;
}) {
  const curve = ANIMATION_EASING_CURVES[effectiveEasingId];
  const padX = 20;
  const padY = 14;
  const w = 180;
  const h = 68;
  const isSpring = Boolean(curve.spring);

  let pathD = '';
  let cp1 = { x: padX, y: padY + h };
  let cp2 = { x: padX + w, y: padY };

  if (curve.bezier) {
    const [x1, y1, x2, y2] = curve.bezier;
    cp1 = { x: padX + x1 * w, y: padY + (1 - y1) * h };
    cp2 = { x: padX + x2 * w, y: padY + (1 - y2) * h };
    pathD = `M ${padX} ${padY + h} C ${cp1.x.toFixed(1)} ${cp1.y.toFixed(1)}, ${cp2.x.toFixed(1)} ${cp2.y.toFixed(1)}, ${padX + w} ${padY}`;
  } else if (curve.spring) {
    const zeta = effectiveEasingId === 'spring-snappy' ? 0.72 : 0.86;
    const omega = effectiveEasingId === 'spring-snappy' ? 11.5 : 8.5;
    const points: string[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const damp = Math.exp(-zeta * omega * t);
      const val = 1 - damp * Math.cos(Math.sqrt(1 - zeta * zeta) * omega * t);
      const px = padX + t * w;
      const py = padY + (1 - val) * h;
      points.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    pathD = points.join(' ');
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50/80 p-2.5">
      <div className="flex items-center justify-between text-[10.5px] font-mono text-zinc-500 mb-1.5">
        <span className="font-semibold text-zinc-800">{curve.label}</span>
        <span>
          {curve.bezier
            ? `cubic-bezier(${curve.bezier.join(', ')})`
            : `spring(k:${curve.spring?.stiffness}, d:${curve.spring?.damping})`}
        </span>
      </div>
      <svg
        viewBox="0 0 220 96"
        className="w-full h-[86px] overflow-visible"
        role="img"
        aria-label={`Biểu đồ đường cong vật lý ${curve.label}`}
      >
        <rect
          x={padX}
          y={padY}
          width={w}
          height={h}
          fill="#FFFFFF"
          stroke="#E4E4E7"
          strokeWidth="1"
          rx="4"
        />
        <line x1={padX} y1={padY + h / 2} x2={padX + w} y2={padY + h / 2} stroke="#F4F4F5" />
        <line x1={padX + w / 2} y1={padY} x2={padX + w / 2} y2={padY + h} stroke="#F4F4F5" />
        <line
          x1={padX}
          y1={padY + h}
          x2={padX + w}
          y2={padY}
          stroke="#E4E4E7"
          strokeDasharray="3 3"
        />

        {!isSpring && (
          <>
            <line
              x1={padX}
              y1={padY + h}
              x2={cp1.x}
              y2={cp1.y}
              stroke="#94A3B8"
              strokeWidth="1"
            />
            <line
              x1={padX + w}
              y1={padY}
              x2={cp2.x}
              y2={cp2.y}
              stroke="#94A3B8"
              strokeWidth="1"
            />
            <circle cx={cp1.x} cy={cp1.y} r="3.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.75" />
            <circle cx={cp2.x} cy={cp2.y} r="3.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.75" />
          </>
        )}

        <path d={pathD} fill="none" stroke="#18181B" strokeWidth="2.25" strokeLinecap="round" />
        <circle cx={padX} cy={padY + h} r="3" fill="#18181B" />
        <circle cx={padX + w} cy={padY} r="3" fill="#18181B" />
      </svg>
    </div>
  );
}

export function AnimationControlsPanel({
  preset,
  config,
  trigger,
  onChange,
  onTriggerChange,
  onReset,
  onReplayPreview,
}: AnimationControlsPanelProps) {
  const isInstant = preset.id === 'appear';
  const effectiveDurationMs = isInstant ? 0 : (config.durationMs ?? preset.defaultDurationMs);
  const effectiveDelayMs = config.delayMs ?? 0;
  const effectiveStaggerMs = config.staggerMs ?? 55;
  const effectiveDirection: AnimationDirection = config.direction ?? 'auto';
  const effectiveEasingChoice: AnimationEasingId = config.easing ?? 'default';
  const resolvedCurveId: Exclude<AnimationEasingId, 'default'> =
    effectiveEasingChoice === 'default' ? preset.defaultEasing : effectiveEasingChoice;
  const effectiveIntensity = config.intensity ?? 1;
  const effectiveAccent = config.accentColor ?? DEFAULT_ANIMATION_ACCENT;

  const updateAndReplay = (patch: Partial<AnimationRuntimeConfig>) => {
    onChange({ ...config, ...patch });
    onReplayPreview();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-[12.5px] font-semibold text-zinc-950 truncate">
            Tinh chỉnh · {preset.name}
          </h3>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Cập nhật tức thì lên sân khấu &amp; đồng bộ sang tab Mã nhúng.
          </p>
        </div>
        <button
          type="button"
          data-anim-tuning-reset
          onClick={() => {
            onReset();
            onReplayPreview();
          }}
          className="h-7 px-2 inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 transition-colors shrink-0 whitespace-nowrap"
        >
          <RotateCcw className="w-3 h-3" />
          Mặc định
        </button>
      </div>

      {/* Duration Slider (100ms - 2000ms) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11.5px]">
          <label htmlFor="anim-tuning-duration" className="font-medium text-zinc-700">
            Thời lượng (Duration)
          </label>
          <span className="font-mono font-semibold text-zinc-900 tabular-nums">
            {isInstant ? '0ms' : `${effectiveDurationMs}ms`}
          </span>
        </div>
        <input
          id="anim-tuning-duration"
          data-anim-duration-slider
          type="range"
          min={100}
          max={2000}
          step={20}
          disabled={isInstant}
          value={isInstant ? 100 : effectiveDurationMs}
          onChange={(e) => onChange({ ...config, durationMs: Number(e.target.value) })}
          onMouseUp={onReplayPreview}
          onKeyUp={onReplayPreview}
          className="w-full accent-zinc-900 cursor-pointer disabled:opacity-40"
        />
        <div className="flex justify-between text-[10px] font-mono text-zinc-400 tabular-nums">
          <span>100ms</span>
          <span>Mặc định: {preset.defaultDurationMs}ms</span>
          <span>2000ms</span>
        </div>
      </div>

      {/* Delay & Stagger Sliders */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11.5px]">
            <label htmlFor="anim-tuning-delay" className="font-medium text-zinc-700">
              Độ trễ (Delay)
            </label>
            <span className="font-mono font-semibold text-zinc-900 tabular-nums">
              {effectiveDelayMs}ms
            </span>
          </div>
          <input
            id="anim-tuning-delay"
            type="range"
            min={0}
            max={1000}
            step={20}
            value={effectiveDelayMs}
            onChange={(e) => onChange({ ...config, delayMs: Number(e.target.value) })}
            onMouseUp={onReplayPreview}
            onKeyUp={onReplayPreview}
            className="w-full accent-zinc-900 cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11.5px]">
            <label htmlFor="anim-tuning-stagger" className="font-medium text-zinc-700">
              Nhịp Stagger
            </label>
            <span className="font-mono font-semibold text-zinc-900 tabular-nums">
              {effectiveStaggerMs}ms
            </span>
          </div>
          <input
            id="anim-tuning-stagger"
            type="range"
            min={0}
            max={200}
            step={5}
            value={effectiveStaggerMs}
            onChange={(e) => onChange({ ...config, staggerMs: Number(e.target.value) })}
            onMouseUp={onReplayPreview}
            onKeyUp={onReplayPreview}
            className="w-full accent-zinc-900 cursor-pointer"
          />
        </div>
      </div>

      {/* Direction Selector */}
      <div className="space-y-1.5">
        <span className="block text-[11.5px] font-medium text-zinc-700">
          Hướng chuyển động (Direction)
        </span>
        <div className="grid grid-cols-6 gap-1" role="group" aria-label="Hướng hoạt ảnh">
          {DIRECTION_OPTIONS.map((opt) => {
            const active = effectiveDirection === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                data-anim-direction={opt.id}
                onClick={() => updateAndReplay({ direction: opt.id })}
                className={`h-7 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-zinc-900 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Easing Selector + Live SVG Curve */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="anim-tuning-easing" className="text-[11.5px] font-medium text-zinc-700">
            Đường cong vật lý (Easing)
          </label>
          <select
            id="anim-tuning-easing"
            data-anim-easing-select
            value={effectiveEasingChoice}
            onChange={(e) => updateAndReplay({ easing: e.target.value as AnimationEasingId })}
            className="h-7 px-2 rounded-md border border-zinc-200 bg-white text-[11.5px] font-medium text-zinc-800 focus:outline-none focus:border-zinc-900"
          >
            {EASING_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <AnimationEasingCurveGraph effectiveEasingId={resolvedCurveId} />
      </div>

      {/* Intensity Slider (50% - 150%) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11.5px]">
          <label htmlFor="anim-tuning-intensity" className="font-medium text-zinc-700">
            Cường độ biên độ (Intensity)
          </label>
          <span className="font-mono font-semibold text-zinc-900 tabular-nums">
            {Math.round(effectiveIntensity * 100)}%
          </span>
        </div>
        <input
          id="anim-tuning-intensity"
          type="range"
          min={50}
          max={150}
          step={5}
          value={Math.round(effectiveIntensity * 100)}
          onChange={(e) => onChange({ ...config, intensity: Number(e.target.value) / 100 })}
          onMouseUp={onReplayPreview}
          onKeyUp={onReplayPreview}
          className="w-full accent-zinc-900 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] font-mono text-zinc-400 tabular-nums">
          <span>50% (Tinh tế)</span>
          <span>100%</span>
          <span>150% (Mạnh)</span>
        </div>
      </div>

      {/* Trigger Mode Selector */}
      <div className="space-y-1.5">
        <span className="block text-[11.5px] font-medium text-zinc-700">
          Chế độ kích hoạt (Trigger Mode)
        </span>
        <div className="grid grid-cols-3 gap-1" role="group" aria-label="Chế độ kích hoạt hoạt ảnh">
          {TRIGGER_OPTIONS.map((opt) => {
            const active = trigger === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                data-anim-trigger-opt={opt.id}
                onClick={() => {
                  onTriggerChange(opt.id);
                  onReplayPreview();
                }}
                className={`h-7 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-zinc-900 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent Tint Swatches */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11.5px]">
          <span className="font-medium text-zinc-700">Màu nhấn (Accent Tint)</span>
          <span className="font-mono text-[11px] text-zinc-500 uppercase">{effectiveAccent}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {ANIMATION_ACCENT_SWATCHES.map((swatch) => {
            const active = effectiveAccent.toUpperCase() === swatch.hex.toUpperCase();
            return (
              <button
                key={swatch.hex}
                type="button"
                title={swatch.label}
                aria-label={`Chọn màu nhấn ${swatch.label}`}
                aria-pressed={active}
                data-anim-accent={swatch.hex}
                onClick={() => updateAndReplay({ accentColor: swatch.hex })}
                className={`w-7 h-7 rounded-md border transition-transform ${
                  active
                    ? 'ring-2 ring-zinc-900 ring-offset-1 scale-105 border-zinc-900'
                    : 'border-zinc-300 hover:scale-105'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
          <input
            type="color"
            aria-label="Chọn màu nhấn hoạt ảnh tùy chỉnh"
            value={effectiveAccent}
            onChange={(e) => updateAndReplay({ accentColor: e.target.value })}
            className="w-7 h-7 p-0.5 rounded-md border border-zinc-300 bg-white cursor-pointer"
          />
        </div>
        <p className="text-[10.5px] text-zinc-400 leading-relaxed">
          Áp dụng trực tiếp cho <em>Highlighter Sweep</em>, <em>Border Beam</em>, <em>CAD Trace</em>,{' '}
          <em>Ink Brush</em> và <em>Keynote Line Draw</em>.
        </p>
      </div>
    </div>
  );
}
