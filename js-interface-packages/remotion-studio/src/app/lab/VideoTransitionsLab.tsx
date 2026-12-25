import { useEffect, useMemo, useState } from 'react';
import { StudioLabWorkbench } from '@webdocs/studio-shell';
import katex from 'katex';
import {
  Check,
  Code2,
  Columns2,
  Copy,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  resolveVideoTransitionStyle,
  type VideoTransitionEasing,
  type VideoTransitionKind,
} from '../../lib/video/navigation/transitions';
import {
  VIDEO_TRANSITION_CATEGORIES,
  VIDEO_TRANSITION_PRESETS,
  buildEasingCurvePath,
  type VideoTransitionCategory,
} from './motionRegistry';

type InspectorTab = 'library' | 'tuning' | 'export';

const EASING_OPTIONS: ReadonlyArray<{ id: VideoTransitionEasing; label: string }> = [
  { id: 'linear', label: 'Linear' },
  { id: 'ease-out', label: 'Ease Out' },
  { id: 'ease-in-out', label: 'Ease In-Out' },
  { id: 'snappy', label: 'Snappy' },
  { id: 'spring-soft', label: 'Spring Soft' },
];

const SPEED_OPTIONS = [0.25, 0.5, 1, 1.5] as const;

function AcademicSceneSurface({
  variant,
  label,
  formulaHtml,
  compact = false,
}: {
  variant: 'a' | 'b';
  label: string;
  formulaHtml: string;
  compact?: boolean;
}) {
  if (variant === 'a') {
    return (
      <div
        className={`w-full h-full flex flex-col justify-between ${
          compact ? 'p-2' : 'p-6'
        }`}
        style={{
          background: 'linear-gradient(135deg, #faf7f2 0%, #f1ece2 100%)',
          color: '#1c1917',
          fontFamily: '"EB Garamond", Georgia, serif',
        }}
      >
        {!compact && (
          <div className="flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.14em] text-stone-500">
            <span>OPENING · 01 · EDITORIAL</span>
            <span>CS204 · TOÁN RỜI RẠC</span>
          </div>
        )}
        <div className={compact ? 'space-y-0.5' : 'grid grid-cols-12 gap-4 items-center'}>
          <div className={compact ? '' : 'col-span-7 space-y-2'}>
            {!compact && (
              <div className="text-xs font-sans font-semibold text-amber-800">04 · Mở đầu Bài học</div>
            )}
            <div className={compact ? 'text-[9px] font-semibold leading-tight text-stone-800' : 'text-2xl font-semibold leading-tight tracking-tight text-stone-900'}>
              {compact ? '04 · Bất biến' : 'Nguyên lý Bất biến & Ứng dụng Giải thuật'}
            </div>
            {!compact && (
              <div className="text-xs font-sans text-stone-600 leading-relaxed">
                Xây dựng lập luận chặt chẽ về tính đúng đắn và điều kiện dừng của hệ rời rạc.
              </div>
            )}
          </div>
          {!compact && (
            <div className="col-span-5 rounded-lg border border-stone-300/80 bg-white/85 p-3 font-sans text-[11px] space-y-1.5 shadow-sm">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-800">Mục tiêu</div>
              <div className="text-stone-700">01 · Nhận diện đại lượng bất biến</div>
              <div className="text-stone-700">02 · Chứng minh vòng lặp đúng</div>
              <div className="text-stone-700">03 · Hàm thế năng đảm bảo dừng</div>
            </div>
          )}
        </div>
        {!compact && (
          <div className="flex items-center justify-between text-[10px] font-sans text-stone-500 border-t border-stone-300/60 pt-2">
            <span>TS. Nguyễn Minh Quân</span>
            <span>1920 × 1080 · 30fps</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col justify-between ${
        compact ? 'p-2' : 'p-6'
      }`}
      style={{
        background: 'linear-gradient(135deg, #0b1220 0%, #172554 55%, #0f172a 100%)',
        color: '#f8fafc',
      }}
    >
      {!compact && (
        <div className="flex items-center justify-between text-[10px] font-mono text-sky-300/90">
          <span>THEORY · 02 · {label.toUpperCase()}</span>
          <span>SCENE B</span>
        </div>
      )}
      <div className={compact ? 'space-y-0.5' : 'space-y-3 text-center my-auto'}>
        <div className={compact ? 'text-[9px] font-semibold text-sky-200 truncate' : 'text-xl font-semibold tracking-tight text-white'}>
          {compact ? label : 'Định lý Cơ bản của Giải tích'}
        </div>
        {!compact ? (
          <div
            className="mx-auto max-w-md rounded-xl border border-sky-400/30 bg-slate-950/60 px-4 py-2.5 text-sky-100"
            dangerouslySetInnerHTML={{ __html: formulaHtml }}
          />
        ) : (
          <div className="text-[8px] font-mono text-sky-300/80">∫ f(x) dx</div>
        )}
      </div>
      {!compact && (
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/10 pt-2">
          <span>VideoConceptDefinitionScene</span>
          <span>Frame-Driven Deterministic</span>
        </div>
      )}
    </div>
  );
}

function TransitionStageFrame({
  label,
  kind,
  progress,
  easing,
  reducedMotion,
  formulaHtml,
  compact = false,
}: {
  label: string;
  kind: VideoTransitionKind;
  progress: number;
  easing: VideoTransitionEasing;
  reducedMotion: boolean;
  formulaHtml: string;
  compact?: boolean;
}) {
  const style = resolveVideoTransitionStyle(kind, progress, reducedMotion, easing);
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-300/80 shadow-sm ${
        compact ? 'h-14 w-24 shrink-0' : 'aspect-video w-full'
      }`}
    >
      <div className="absolute inset-0">
        <AcademicSceneSurface variant="a" label={label} formulaHtml={formulaHtml} compact={compact} />
      </div>
      <div className="absolute inset-0" style={style}>
        <AcademicSceneSurface variant="b" label={label} formulaHtml={formulaHtml} compact={compact} />
      </div>
    </div>
  );
}

export function VideoTransitionsLab() {
  const [transitionA, setTransitionA] = useState<VideoTransitionKind>('blur-dissolve');
  const [transitionB, setTransitionB] = useState<VideoTransitionKind>('iris-circle');
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('library');

  const [category, setCategory] = useState<'all' | VideoTransitionCategory>('all');
  const [query, setQuery] = useState<string>('');

  const [durationInFrames, setDurationInFrames] = useState<number>(24);
  const [fps, setFps] = useState<number>(30);
  const [easing, setEasing] = useState<VideoTransitionEasing>('ease-out');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  const [progress, setProgress] = useState<number>(0.55);
  const [playing, setPlaying] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const formulaHtml = useMemo(
    () =>
      katex.renderToString('\\int_a^b f(x)\\,dx = F(b) - F(a)', {
        displayMode: true,
        throwOnError: false,
      }),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIDEO_TRANSITION_PRESETS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.label.toLowerCase().includes(q) ||
        p.labelVi.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const activePresetA =
    VIDEO_TRANSITION_PRESETS.find((p) => p.id === transitionA) ?? VIDEO_TRANSITION_PRESETS[0];
  const activePresetB =
    VIDEO_TRANSITION_PRESETS.find((p) => p.id === transitionB) ?? VIDEO_TRANSITION_PRESETS[1];

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let lastTs = performance.now();
    const durationMs = Math.max(300, (durationInFrames / Math.max(1, fps)) * 1000);
    const tick = (now: number) => {
      const dt = now - lastTs;
      lastTs = now;
      setProgress((prev) => {
        const next = prev + (dt * playbackRate) / durationMs;
        return next > 1 ? 0 : next;
      });
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [playing, durationInFrames, fps, playbackRate]);

  const currentFrame = Math.round(progress * durationInFrames);
  const jsxSnippet = `import { VideoTransitionTrack } from '@lib/video';\nimport { useCurrentFrame } from 'remotion';\n\nconst frame = useCurrentFrame();\nconst progress = Math.max(0, Math.min(1, frame / ${durationInFrames}));\n\n<VideoTransitionTrack\n  kind="${activePresetA.id}"\n  easing="${easing}"\n  progress={progress}\n>\n  <VideoConceptDefinitionScene title="Số nguyên tố" statement="Số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó." />\n</VideoTransitionTrack>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsxSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <StudioLabWorkbench
      title="Video Transitions Lab"
      countLabel={`${VIDEO_TRANSITION_PRESETS.length} hiệu ứng`}
      filtersSlot={
        <>
          {VIDEO_TRANSITION_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                category === cat.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </>
      }
      toolbarActions={
        <button
          type="button"
          onClick={() => setCompareMode((v) => !v)}
          className={`ws-lab-btn inline-flex items-center gap-1.5 ${
            compareMode ? '!bg-slate-900 !text-white !border-slate-900' : ''
          }`}
        >
          <Columns2 size={14} />
          <span>So sánh A/B</span>
        </button>
      }
      stageSlot={
        <div className={`grid gap-3 w-full ${compareMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
          <div className="space-y-1.5">
            {compareMode && (
              <div className="text-[11px] font-mono font-semibold text-blue-700">
                A · {activePresetA.label}
              </div>
            )}
            <TransitionStageFrame
              label={activePresetA.label}
              kind={activePresetA.id}
              progress={progress}
              easing={easing}
              reducedMotion={reducedMotion}
              formulaHtml={formulaHtml}
            />
          </div>
          {compareMode && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono font-semibold text-amber-700">
                B · {activePresetB.label}
              </div>
              <TransitionStageFrame
                label={activePresetB.label}
                kind={activePresetB.id}
                progress={progress}
                easing={easing}
                reducedMotion={reducedMotion}
                formulaHtml={formulaHtml}
              />
            </div>
          )}
        </div>
      }
      transportBar={
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
            aria-label={playing ? 'Tạm dừng' : 'Phát'}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            type="button"
            onClick={() => {
              setProgress(0);
              setPlaying(true);
            }}
            className="ws-lab-btn inline-flex items-center gap-1"
          >
            <RotateCcw size={12} />
            <span>Chạy lại</span>
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={progress}
            onChange={(e) => {
              setPlaying(false);
              setProgress(Number(e.target.value));
            }}
            className="flex-1 min-w-[140px] accent-blue-600"
            aria-label="Tiến độ chuyển cảnh"
          />
          <span className="font-mono text-xs text-slate-600 w-24 text-right">
            {currentFrame}/{durationInFrames}f
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
            {SPEED_OPTIONS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setPlaybackRate(spd)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
                  playbackRate === spd ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      }
      inspectorTabs={[
        { id: 'library', label: `Thư viện (${filtered.length})`, icon: <Layers size={13} /> },
        { id: 'tuning', label: 'Tinh chỉnh', icon: <SlidersHorizontal size={13} /> },
        { id: 'export', label: 'Mã nhúng', icon: <Code2 size={13} /> },
      ]}
      activeInspectorTab={inspectorTab}
      onSelectInspectorTab={(id) => setInspectorTab(id as InspectorTab)}
      inspectorSlot={
        <div className="space-y-2.5">
          {inspectorTab === 'library' && (
            <>
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm hiệu ứng (blur, iris, flip...)"
                  className="w-full pl-7 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                />
              </div>
              {filtered.map((preset) => {
                const isA = preset.id === transitionA;
                const isB = compareMode && preset.id === transitionB;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      if (compareMode && isA) {
                        setTransitionB(preset.id);
                      } else {
                        setTransitionA(preset.id);
                        setDurationInFrames(preset.defaultDurationInFrames);
                        setEasing(preset.easing);
                      }
                    }}
                    className={`w-full text-left flex items-center gap-2.5 rounded-xl border p-2 transition-all ${
                      isA
                        ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-200'
                        : isB
                          ? 'border-amber-500 bg-amber-50/40 ring-1 ring-amber-200'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <TransitionStageFrame
                      label={preset.label}
                      kind={preset.id}
                      progress={0.55}
                      easing={preset.easing}
                      reducedMotion={false}
                      formulaHtml={formulaHtml}
                      compact
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-semibold text-xs text-slate-900 truncate">
                          {preset.label}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 shrink-0">
                          {preset.defaultDurationInFrames}f
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">{preset.labelVi}</div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {preset.category} · {preset.easing}
                      </div>
                    </div>
                  </button>
                );
              })}
            </>
          )}

          {inspectorTab === 'tuning' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <svg viewBox="0 0 120 60" className="w-24 h-12 rounded border border-slate-200 bg-white shrink-0">
                  <line x1="10" y1="50" x2="110" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="10" y1="12" x2="10" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                  <path d={buildEasingCurvePath(easing)} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <div className="space-y-0.5">
                  <div className="font-semibold text-slate-900">{activePresetA.labelVi}</div>
                  <div className="text-slate-500 leading-snug">{activePresetA.descriptionVi}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <label className="space-y-1">
                  <span className="font-semibold text-slate-600">Thời lượng (frames)</span>
                  <input
                    type="number"
                    min={6}
                    max={90}
                    value={durationInFrames}
                    onChange={(e) => setDurationInFrames(Math.max(6, Math.min(90, Number(e.target.value) || 24)))}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-slate-600">FPS</span>
                  <select
                    value={fps}
                    onChange={(e) => setFps(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono"
                  >
                    <option value={24}>24 fps</option>
                    <option value={30}>30 fps</option>
                    <option value={60}>60 fps</option>
                  </select>
                </label>
              </div>
              <div className="space-y-1.5">
                <div className="font-semibold text-slate-600">Đường cong Easing</div>
                <div className="flex flex-wrap gap-1.5">
                  {EASING_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setEasing(opt.id)}
                      className={`px-2.5 py-1 rounded-md border font-normal ${
                        easing === opt.id
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="font-semibold text-slate-700">Giả lập reducedMotion</span>
                <input
                  type="checkbox"
                  checked={reducedMotion}
                  onChange={(e) => setReducedMotion(e.target.checked)}
                  className="accent-blue-600"
                />
              </label>
            </div>
          )}

          {inspectorTab === 'export' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">JSX Remotion (Deterministic)</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="ws-lab-btn inline-flex items-center gap-1"
                >
                  {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                  <span>{copied ? 'Đã copy' : 'Copy JSX'}</span>
                </button>
              </div>
              <pre className="rounded-xl bg-slate-950 text-slate-100 p-3 text-[11px] font-mono whitespace-pre-wrap break-words leading-relaxed">
                {jsxSnippet}
              </pre>
            </div>
          )}
        </div>
      }
    />
  );
}
