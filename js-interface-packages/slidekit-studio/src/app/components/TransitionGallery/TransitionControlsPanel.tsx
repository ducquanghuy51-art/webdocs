import { RotateCcw } from 'lucide-react';
import {
  DEFAULT_TRANSITION_ACCENT,
  EASING_CURVES,
  type TransitionAxisDirection,
  type TransitionEasingId,
  type TransitionPreset,
  type TransitionRuntimeConfig,
} from '../../../lib';
import { ACCENT_SWATCHES } from './galleryUtils';

export interface TransitionControlsPanelProps {
  preset: TransitionPreset;
  config: TransitionRuntimeConfig;
  onChange: (next: TransitionRuntimeConfig) => void;
  onReset: () => void;
  onTriggerPreview: () => void;
}

const DIRECTION_OPTIONS: Array<{ id: TransitionAxisDirection; label: string }> = [
  { id: 'auto', label: 'Auto' },
  { id: 'left', label: 'Trái' },
  { id: 'right', label: 'Phải' },
  { id: 'up', label: 'Lên' },
  { id: 'down', label: 'Xuống' },
];

const EASING_OPTIONS: Array<{ id: TransitionEasingId; label: string }> = [
  { id: 'default', label: 'Preset mặc định' },
  { id: 'apple-quint', label: 'Apple Quintic' },
  { id: 'cinema-expo', label: 'Cinema Expo' },
  { id: 'spring-snappy', label: 'Spring Snappy' },
  { id: 'spring-silky', label: 'Spring Silky' },
];

/**
 * Plots either a cubic-bezier path `(x1, y1, x2, y2)` or a damped spring response curve
 * in a clean 220×96 architectural SVG viewport.
 */
function EasingCurveGraph({
  effectiveEasingId,
}: {
  effectiveEasingId: Exclude<TransitionEasingId, 'default'>;
}) {
  const curve = EASING_CURVES[effectiveEasingId];
  const padX = 20;
  const padY = 14;
  const w = 180;
  const h = 68;

  const isSpring = Boolean(curve.spring);

  // Build cubic-bezier coordinates or sampled damped spring polyline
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
        className="w-full h-[88px] overflow-visible"
        role="img"
        aria-label={`Biểu đồ đường cong ${curve.label}`}
      >
        {/* Architectural grid lines */}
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

        {/* Bezier tangent handles */}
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

        {/* Motion velocity curve */}
        <path d={pathD} fill="none" stroke="#18181B" strokeWidth="2.25" strokeLinecap="round" />

        {/* Start & End Anchor Dots */}
        <circle cx={padX} cy={padY + h} r="3" fill="#18181B" />
        <circle cx={padX + w} cy={padY} r="3" fill="#18181B" />
      </svg>
    </div>
  );
}

export function TransitionControlsPanel({
  preset,
  config,
  onChange,
  onReset,
  onTriggerPreview,
}: TransitionControlsPanelProps) {
  const effectiveDurationMs = config.durationMs ?? preset.defaultDurationMs;
  const effectiveDirection: TransitionAxisDirection = config.direction ?? 'auto';
  const effectiveEasingChoice: TransitionEasingId = config.easing ?? 'default';
  const resolvedCurveId: Exclude<TransitionEasingId, 'default'> =
    effectiveEasingChoice === 'default' ? preset.defaultEasing : effectiveEasingChoice;
  const effectiveIntensity = config.intensity ?? 1;
  const effectiveAccent = config.accentColor ?? DEFAULT_TRANSITION_ACCENT;

  const updateAndPlay = (patch: Partial<TransitionRuntimeConfig>) => {
    onChange({ ...config, ...patch });
    onTriggerPreview();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[12.5px] font-semibold text-zinc-950">
            Tinh chỉnh thông số · {preset.name}
          </h3>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Mọi thay đổi áp dụng tức thì lên sân khấu &amp; mã xuất.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onReset();
            onTriggerPreview();
          }}
          className="h-7 px-2 inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 transition-colors shrink-0"
        >
          <RotateCcw className="w-3 h-3" />
          Mặc định
        </button>
      </div>

      {/* Duration Slider */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11.5px]">
          <label htmlFor="tuning-duration-slider" className="font-medium text-zinc-700">
            Thời lượng (Duration)
          </label>
          <span className="font-mono font-semibold text-zinc-900 tabular-nums">
            {preset.id === 'none' ? '0ms' : `${effectiveDurationMs}ms`}
          </span>
        </div>
        <input
          id="tuning-duration-slider"
          type="range"
          min={150}
          max={1400}
          step={20}
          disabled={preset.id === 'none'}
          value={preset.id === 'none' ? 150 : effectiveDurationMs}
          onChange={(e) => onChange({ ...config, durationMs: Number(e.target.value) })}
          onMouseUp={onTriggerPreview}
          onKeyUp={onTriggerPreview}
          className="w-full accent-zinc-900 cursor-pointer disabled:opacity-40"
        />
        <div className="flex justify-between text-[10px] font-mono text-zinc-400 tabular-nums">
          <span>150ms</span>
          <span>Mặc định: {preset.defaultDurationMs}ms</span>
          <span>1400ms</span>
        </div>
      </div>

      {/* Direction Selector */}
      <div className="space-y-1.5">
        <span className="block text-[11.5px] font-medium text-zinc-700">
          Hướng chuyển động (Direction)
        </span>
        <div className="grid grid-cols-5 gap-1" role="group" aria-label="Hướng chuyển động">
          {DIRECTION_OPTIONS.map((opt) => {
            const active = effectiveDirection === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                data-tuning-direction={opt.id}
                onClick={() => updateAndPlay({ direction: opt.id })}
                className={`h-7 rounded-md text-[11px] font-medium transition-colors ${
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

      {/* Easing Curve Selector + Live SVG Graph */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="tuning-easing-select" className="text-[11.5px] font-medium text-zinc-700">
            Đường cong vật lý (Easing)
          </label>
          <select
            id="tuning-easing-select"
            value={effectiveEasingChoice}
            onChange={(e) => updateAndPlay({ easing: e.target.value as TransitionEasingId })}
            className="h-7 px-2 rounded-md border border-zinc-200 bg-white text-[11.5px] font-medium text-zinc-800 focus:outline-none focus:border-zinc-900"
          >
            {EASING_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <EasingCurveGraph effectiveEasingId={resolvedCurveId} />
      </div>

      {/* Intensity Slider */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11.5px]">
          <label htmlFor="tuning-intensity-slider" className="font-medium text-zinc-700">
            Cường độ (Intensity)
          </label>
          <span className="font-mono font-semibold text-zinc-900 tabular-nums">
            {Math.round(effectiveIntensity * 100)}%
          </span>
        </div>
        <input
          id="tuning-intensity-slider"
          type="range"
          min={50}
          max={150}
          step={5}
          value={Math.round(effectiveIntensity * 100)}
          onChange={(e) => onChange({ ...config, intensity: Number(e.target.value) / 100 })}
          onMouseUp={onTriggerPreview}
          onKeyUp={onTriggerPreview}
          className="w-full accent-zinc-900 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] font-mono text-zinc-400 tabular-nums">
          <span>50% (Nhẹ)</span>
          <span>100%</span>
          <span>150% (Mạnh)</span>
        </div>
      </div>

      {/* Accent Color Swatches */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11.5px]">
          <span className="font-medium text-zinc-700">Màu nhấn / Lớp trung gian (Accent Tint)</span>
          <span className="font-mono text-[11px] text-zinc-500 uppercase">{effectiveAccent}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {ACCENT_SWATCHES.map((swatch) => {
            const active = effectiveAccent.toUpperCase() === swatch.hex.toUpperCase();
            return (
              <button
                key={swatch.hex}
                type="button"
                title={swatch.label}
                aria-label={`Chọn màu nhấn ${swatch.label}`}
                aria-pressed={active}
                data-accent-swatch={swatch.hex}
                onClick={() => updateAndPlay({ accentColor: swatch.hex })}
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
            aria-label="Chọn màu nhấn tùy chỉnh"
            value={effectiveAccent}
            onChange={(e) => updateAndPlay({ accentColor: e.target.value })}
            className="w-7 h-7 p-0.5 rounded-md border border-zinc-300 bg-white cursor-pointer"
          />
        </div>
        <p className="text-[10.5px] text-zinc-400 leading-relaxed">
          Áp dụng trực tiếp cho <em>Fade Through Color</em>, <em>Blueprint Laser Scan</em> và vòng sáng <em>Cinema Iris</em>.
        </p>
      </div>
    </div>
  );
}
