import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { StudioLabWorkbench } from '@webdocs/studio-shell';
import katex from 'katex';
import {
  Check,
  Code2,
  Columns2,
  Copy,
  Layers,
  ListOrdered,
  Pause,
  Play,
  RotateCcw,
  Search,
} from 'lucide-react';
import { evaluateTransitionEasing } from '../../lib/video/navigation/transitions';
import {
  VIDEO_MOTION_PRESETS,
  type VideoMotionPhase,
  type VideoMotionPreset,
  type VideoMotionTarget,
} from './motionRegistry';

type InspectorTab = 'library' | 'timeline' | 'export';

const PHASE_FILTERS: ReadonlyArray<{ id: 'all' | VideoMotionPhase; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'entrance', label: 'Entrance' },
  { id: 'emphasis', label: 'Emphasis' },
  { id: 'exit', label: 'Exit' },
];

const SUBJECT_OPTIONS: ReadonlyArray<{ id: VideoMotionTarget; label: string }> = [
  { id: 'typography', label: 'Typography' },
  { id: 'math', label: 'KaTeX Math' },
  { id: 'cards', label: '3 Cards' },
  { id: 'svg-code', label: 'SVG & Code' },
  { id: 'scene', label: 'Video Beat' },
];

function computeMotionStyle(preset: VideoMotionPreset, rawT: number): CSSProperties {
  const t = evaluateTransitionEasing(preset.easing, rawT);
  const inv = 1 - t;
  switch (preset.previewKind) {
    case 'fade':
      return { opacity: t };
    case 'slide-up':
      return { opacity: t, transform: `translateY(${(inv * 28).toFixed(1)}px)` };
    case 'wipe':
      return { clipPath: `inset(0 ${(inv * 100).toFixed(1)}% 0 0)` };
    case 'scale-pop':
      return { opacity: Math.min(1, rawT * 1.4), transform: `scale(${(0.75 + 0.25 * t).toFixed(3)})` };
    case 'stagger':
      return { opacity: t, transform: `translateY(${(inv * 16).toFixed(1)}px)` };
    case 'masked-rise':
      return { clipPath: `inset(0 0 ${(inv * 100).toFixed(1)}% 0)`, transform: `translateY(${(inv * 20).toFixed(1)}px)` };
    case 'blur-focus':
      return { opacity: t, filter: `blur(${(inv * 10).toFixed(1)}px)`, transform: `scale(${(0.96 + 0.04 * t).toFixed(3)})` };
    case 'arc': {
      const x = -inv * 48;
      const y = -Math.sin(rawT * Math.PI) * 32 + inv * 12;
      return { opacity: Math.min(1, rawT * 1.6), transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)` };
    }
    case 'flip-3d':
      return { opacity: rawT < 0.08 ? rawT / 0.08 : 1, transform: `perspective(800px) rotateY(${(-inv * 80).toFixed(1)}deg)` };
    case 'prism-split':
      return { opacity: t, clipPath: `inset(0 ${(inv * 45).toFixed(1)}% 0 ${(inv * 45).toFixed(1)}%)`, transform: `scale(${(0.92 + 0.08 * t).toFixed(3)})` };
    case 'pulse': {
      const bump = Math.sin(rawT * Math.PI);
      return { transform: `scale(${(1 + bump * 0.1).toFixed(3)})`, boxShadow: `0 0 ${(bump * 24).toFixed(1)}px rgba(56,189,248,${(bump * 0.55).toFixed(2)})` };
    }
    case 'stroke-draw':
      return { opacity: Math.min(1, 0.25 + 0.75 * t) };
    case 'morph':
      return {
        transform: `scale(${(0.86 + 0.14 * t).toFixed(3)})`,
        borderRadius: `${(28 - 16 * t).toFixed(1)}px`,
      };
    case 'choreo':
      return { opacity: Math.min(1, rawT * 1.5), transform: `translateY(${(inv * 12).toFixed(1)}px)` };
    case 'fade-out':
      return { opacity: 1 - t };
    case 'scale-out':
      return { opacity: 1 - t, transform: `scale(${(1 - 0.14 * t).toFixed(3)})` };
    case 'slide-out':
      return { opacity: 1 - t, transform: `translateY(${(t * 28).toFixed(1)}px)` };
    default:
      return { opacity: t };
  }
}

function MotionGlyphSwatch({ preset }: { preset: VideoMotionPreset }) {
  const accent =
    preset.phase === 'entrance'
      ? '#2563eb'
      : preset.phase === 'emphasis'
        ? '#d97706'
        : '#dc2626';
  const glyphStyle = computeMotionStyle(preset, preset.phase === 'exit' ? 0.35 : 0.65);
  return (
    <div className="w-12 h-9 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center overflow-hidden shrink-0">
      <div
        style={{
          width: 24,
          height: 14,
          borderRadius: 4,
          background: accent,
          ...glyphStyle,
        }}
      />
    </div>
  );
}

function SubjectContent({
  subject,
  progress,
  preset,
  formulaHtml,
}: {
  subject: VideoMotionTarget;
  progress: number;
  preset: VideoMotionPreset;
  formulaHtml: string;
}) {
  const style = computeMotionStyle(preset, progress);

  if (subject === 'typography') {
    return (
      <div style={style} className="text-center space-y-2 max-w-md">
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-sky-300">Chuyên đề Giải tích 12</div>
        <div className="text-2xl font-semibold tracking-tight text-white leading-tight">
          Đạo hàm &amp; Khảo sát hàm số
        </div>
        <div className="text-xs text-slate-300">
          Chuyển động thuần frame — nhất quán tuyệt đối giữa preview &amp; MP4.
        </div>
      </div>
    );
  }
  if (subject === 'math') {
    return (
      <div style={style} className="rounded-xl border border-sky-400/30 bg-slate-900/90 px-6 py-4 text-center text-white">
        <div className="text-[10px] font-mono text-sky-300 mb-2">KaTeX Live Render</div>
        <div dangerouslySetInnerHTML={{ __html: formulaHtml }} />
      </div>
    );
  }
  if (subject === 'cards') {
    return (
      <div className="grid grid-cols-3 gap-2.5 w-full max-w-md">
        {['01 · Khái niệm', '02 · Định lý', '03 · Ví dụ'].map((item, idx) => {
          const staggered =
            preset.previewKind === 'stagger'
              ? Math.max(0, Math.min(1, (progress - idx * 0.16) / 0.65))
              : progress;
          return (
            <div
              key={item}
              style={computeMotionStyle(preset, staggered)}
              className="rounded-lg border border-white/15 bg-white/10 p-3 text-center text-white"
            >
              <div className="text-[10px] font-mono text-sky-300">{item}</div>
              <div className="text-xs font-semibold mt-1">Bước {idx + 1}</div>
            </div>
          );
        })}
      </div>
    );
  }
  if (subject === 'svg-code') {
    const dashOffset = 100 - Math.round(progress * 100);
    return (
      <div style={style} className="flex items-center gap-4 w-full max-w-md">
        <svg viewBox="0 0 120 70" className="w-32 h-20 rounded-lg bg-slate-900 border border-white/10 shrink-0">
          <path
            d="M 10 56 Q 35 12 60 36 T 110 18"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={preset.previewKind === 'stroke-draw' ? dashOffset : 0}
          />
        </svg>
        <pre className="flex-1 rounded-lg bg-slate-900 border border-white/10 p-2.5 text-[10px] font-mono text-sky-200 overflow-hidden">
          {`const x = frame / fps;\nreturn Math.sin(x);`}
        </pre>
      </div>
    );
  }
  return (
    <div style={style} className="w-full max-w-md rounded-xl border border-white/15 bg-gradient-to-br from-blue-600/80 to-indigo-950/90 p-5 text-white space-y-2">
      <div className="text-[10px] font-mono text-sky-200">VIDEO BEAT · {preset.componentName}</div>
      <div className="text-lg font-semibold">{preset.labelVi}</div>
      <div className="text-xs text-blue-100/90">{preset.descriptionVi}</div>
    </div>
  );
}

const TIMELINE_LAYERS = [
  { id: 'title', label: '01 · Title (MaskedRise)', start: 0, dur: 24, color: 'bg-blue-500' },
  { id: 'formula', label: '02 · Formula (BlurFocus)', start: 14, dur: 26, color: 'bg-sky-500' },
  { id: 'callout', label: '03 · Callout (Emphasis)', start: 30, dur: 24, color: 'bg-amber-500' },
] as const;

export function VideoAnimationsLab() {
  const [presetAId, setPresetAId] = useState<string>('core-masked-rise');
  const [presetBId, setPresetBId] = useState<string>('core-blur-focus');
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('library');

  const [phaseFilter, setPhaseFilter] = useState<'all' | VideoMotionPhase>('all');
  const [subject, setSubject] = useState<VideoMotionTarget>('math');
  const [query, setQuery] = useState<string>('');

  const [progress, setProgress] = useState<number>(0.65);
  const [playing, setPlaying] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);

  const totalFrames = 60;
  const formulaHtml = useMemo(
    () =>
      katex.renderToString('\\int_a^b f(x)\\,dx = F(b) - F(a)', {
        displayMode: true,
        throwOnError: false,
      }),
    [],
  );

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let lastTs = performance.now();
    const durationMs = 1600;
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
  }, [playing, playbackRate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIDEO_MOTION_PRESETS.filter((p) => {
      if (phaseFilter !== 'all' && p.phase !== phaseFilter) return false;
      if (!q) return true;
      return (
        p.label.toLowerCase().includes(q) ||
        p.labelVi.toLowerCase().includes(q) ||
        p.componentName.toLowerCase().includes(q)
      );
    });
  }, [phaseFilter, query]);

  const presetA = VIDEO_MOTION_PRESETS.find((p) => p.id === presetAId) ?? VIDEO_MOTION_PRESETS[0];
  const presetB = VIDEO_MOTION_PRESETS.find((p) => p.id === presetBId) ?? VIDEO_MOTION_PRESETS[1];
  const playheadFrame = Math.round(progress * totalFrames);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(presetA.jsxSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <StudioLabWorkbench
      title="Video Motion Lab"
      countLabel={`${VIDEO_MOTION_PRESETS.length} presets`}
      filtersSlot={
        <>
          {PHASE_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setPhaseFilter(f.id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                phaseFilter === f.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f.label}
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
        <div className="space-y-3 w-full">
          <div className="flex flex-wrap items-center gap-1.5">
            {SUBJECT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSubject(opt.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                  subject === opt.id ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className={`grid gap-3 ${compareMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
            <div className="relative min-h-[280px] rounded-xl bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 p-6 flex items-center justify-center overflow-hidden shadow-sm">
              <span className="absolute top-3 left-3 text-[10px] font-mono text-sky-300">
                A · {presetA.componentName} ({presetA.phase})
              </span>
              <SubjectContent subject={subject} progress={progress} preset={presetA} formulaHtml={formulaHtml} />
            </div>
            {compareMode && (
              <div className="relative min-h-[280px] rounded-xl bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/60 p-6 flex items-center justify-center overflow-hidden shadow-sm">
                <span className="absolute top-3 left-3 text-[10px] font-mono text-amber-300">
                  B · {presetB.componentName} ({presetB.phase})
                </span>
                <SubjectContent subject={subject} progress={progress} preset={presetB} formulaHtml={formulaHtml} />
              </div>
            )}
          </div>
        </div>
      }
      transportBar={
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white"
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
          />
          <span className="font-mono text-xs text-slate-600 w-24 text-right">
            {playheadFrame}/{totalFrames}f
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
            {[0.5, 1, 1.5].map((spd) => (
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
        { id: 'timeline', label: 'Timeline', icon: <ListOrdered size={13} /> },
        { id: 'export', label: 'Mã nhúng', icon: <Code2 size={13} /> },
      ]}
      activeInspectorTab={inspectorTab}
      onSelectInspectorTab={(id) => setInspectorTab(id as InspectorTab)}
      inspectorSlot={
        <div className="space-y-2">
          {inspectorTab === 'library' && (
            <>
              <div className="relative mb-2">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm wrapper / animation..."
                  className="w-full pl-7 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                />
              </div>
              {filtered.map((preset) => {
                const isA = preset.id === presetAId;
                const isB = compareMode && preset.id === presetBId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      if (compareMode && isA) {
                        setPresetBId(preset.id);
                      } else {
                        setPresetAId(preset.id);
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
                    <MotionGlyphSwatch preset={preset} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-semibold text-xs text-slate-900 truncate">{preset.label}</span>
                        <span className="text-[10px] font-mono text-slate-400">{preset.defaultDurationInFrames}f</span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">{preset.labelVi}</div>
                      <div className="text-[10px] font-mono text-slate-400 truncate">
                        {preset.componentName} · {preset.phase}
                      </div>
                    </div>
                  </button>
                );
              })}
            </>
          )}

          {inspectorTab === 'timeline' && (
            <div className="space-y-3 text-xs">
              <div className="text-[11px] font-mono text-slate-500">
                BUILD ORDER TIMELINE (&lt;Sequence /&gt;) · {playheadFrame}/{totalFrames}f
              </div>
              {TIMELINE_LAYERS.map((layer) => {
                const leftPct = (layer.start / totalFrames) * 100;
                const widthPct = (layer.dur / totalFrames) * 100;
                const active = playheadFrame >= layer.start && playheadFrame <= layer.start + layer.dur;
                return (
                  <div key={layer.id} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className={active ? 'font-semibold text-slate-900' : 'text-slate-600'}>{layer.label}</span>
                      <span className="font-mono text-slate-400">{layer.start}f–{layer.start + layer.dur}f</span>
                    </div>
                    <div className="relative h-2.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`absolute top-0 bottom-0 rounded-full ${layer.color} ${active ? 'opacity-100' : 'opacity-65'}`}
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                      />
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-slate-950"
                        style={{ left: `${progress * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {inspectorTab === 'export' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">{presetA.componentName}</span>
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
                {presetA.jsxSnippet}
              </pre>
            </div>
          )}
        </div>
      }
    />
  );
}
