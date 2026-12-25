import { useMemo, useState } from 'react';
import { StudioCompilerWorkbench } from '@webdocs/studio-shell';
import {
  CANONICAL_COMPILER_FILENAME,
  CANONICAL_COMPILER_SAMPLE_MDX,
  parseCanonicalCompilerMdx,
  type CanonicalCompilerTheme,
} from '@webdocs/domain-visuals/templates';
import {
  StaticFrameProvider,
  VideoThemeProvider,
  type VideoTheme,
} from '@lib/core';
import {
  VIDEO_BLUEPRINT_THEME,
  VIDEO_CHALKBOARD_THEME,
  VIDEO_EDITORIAL_THEME,
  VIDEO_MODERN_THEME,
} from '../../lib/video/themes';
import { VideoStageLayout } from '../../lib/video/stage/shell/VideoStageLayout';
import { VideoLessonIntroScene } from '../../lib/video/templates/opening/VideoLessonIntroScene';
import { Player } from '@remotion/player';
import { MonitorPlay, ShieldAlert, Square } from 'lucide-react';
import type { ShowcaseAspectId } from '../showcase/components/FocusStageView';

const ASPECT_SPECS: Record<ShowcaseAspectId, { w: number; h: number; label: string; safeNote: string }> = {
  '16:9': { w: 1920, h: 1080, label: 'Landscape', safeNote: 'Lề an toàn 5% xung quanh khung hình.' },
  '9:16': { w: 1080, h: 1920, label: 'Vertical', safeNote: 'Tránh đáy 20% và biên phải 15%.' },
  '4:5': { w: 1080, h: 1350, label: 'Feed Portrait', safeNote: 'Lề an toàn 8% trên/dưới.' },
  '1:1': { w: 1080, h: 1080, label: 'Square', safeNote: 'Căn giữa 50% × 50%, lề an toàn 7%.' },
};

const THEME_MAP: Record<CanonicalCompilerTheme, VideoTheme> = {
  editorial: VIDEO_EDITORIAL_THEME,
  modern: VIDEO_MODERN_THEME,
  blueprint: VIDEO_BLUEPRINT_THEME,
  chalkboard: VIDEO_CHALKBOARD_THEME,
};

export interface PlayerTimelineLabProps {
  previewAspect: ShowcaseAspectId;
  onPreviewAspectChange?: (aspect: ShowcaseAspectId) => void;
  renderMode: 'player' | 'static';
  onToggleRenderMode: () => void;
  staticFrame: number;
  onStaticFrameChange: (frame: number) => void;
}

export function PlayerTimelineLab({
  previewAspect,
  renderMode,
  onToggleRenderMode,
  staticFrame,
  onStaticFrameChange,
}: PlayerTimelineLabProps) {
  const [fps, setFps] = useState<number>(30);
  const [durationInFrames, setDurationInFrames] = useState<number>(180);
  const [showSafeArea, setShowSafeArea] = useState<boolean>(false);
  const [activeModeTab, setActiveModeTab] = useState<'live' | 'spec'>('live');
  const [mdxSource, setMdxSource] = useState<string>(CANONICAL_COMPILER_SAMPLE_MDX);
  const [copied, setCopied] = useState<boolean>(false);
  const [copiedCli, setCopiedCli] = useState<boolean>(false);

  const parsed = useMemo(() => parseCanonicalCompilerMdx(mdxSource), [mdxSource]);
  const errorText = parsed.errors.length > 0 ? parsed.errors.join(' · ') : null;

  const spec = ASPECT_SPECS[previewAspect];
  const LiveComposition = useMemo(() => {
    const fm = parsed.frontmatter;
    const objectives = [...parsed.objectives];
    const Comp = () => (
      <VideoThemeProvider theme={THEME_MAP[fm.theme]}>
        <VideoStageLayout>
          <VideoLessonIntroScene
            lessonNumber={fm.lessonNumber}
            title={fm.title}
            eyebrow={fm.eyebrow}
            subtitle={fm.subtitle}
            courseLabel={fm.courseLabel}
            instructor={fm.instructor}
            durationLabel={fm.durationLabel}
            objectives={objectives}
          />
        </VideoStageLayout>
      </VideoThemeProvider>
    );
    return Comp;
  }, [parsed.frontmatter, parsed.objectives]);

  const clampedFrame = Math.min(Math.max(0, staticFrame), Math.max(1, durationInFrames - 1));

  const cliPropsJson = JSON.stringify({
    lessonNumber: parsed.frontmatter.lessonNumber,
    title: parsed.frontmatter.title,
    theme: parsed.frontmatter.theme,
    fps,
    durationInFrames,
  });
  const cliCommand = `npx remotion render src/index.ts MainComp out/video.mp4 --props='${cliPropsJson}'`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(mdxSource);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopiedCli(true);
      window.setTimeout(() => setCopiedCli(false), 1600);
    } catch {
      setCopiedCli(false);
    }
  };

  return (
    <StudioCompilerWorkbench
      title="Remotion Compiler"
      statusText={
        activeModeTab === 'spec'
          ? `${spec.w}×${spec.h} · ${fps}fps`
          : errorText
            ? 'SYNTAX ERROR'
            : `${spec.w}×${spec.h} · LIVE`
      }
      statusTone={activeModeTab === 'spec' ? 'neutral' : errorText ? 'error' : 'ok'}
      modeTabs={[
        { id: 'live', label: 'Biên dịch trực tiếp' },
        { id: 'spec', label: 'Thông số & Tích hợp' },
      ]}
      activeModeTab={activeModeTab}
      onSelectModeTab={(id) => setActiveModeTab(id as 'live' | 'spec')}
      toolbarActions={
        activeModeTab === 'live' ? (
          <>
            <button
              type="button"
              onClick={onToggleRenderMode}
              className="ws-lab-btn inline-flex items-center gap-1.5"
            >
              {renderMode === 'player' ? <MonitorPlay size={13} /> : <Square size={13} />}
              <span>{renderMode === 'player' ? 'Player sống' : 'StaticFrame'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowSafeArea((v) => !v)}
              className="ws-lab-btn inline-flex items-center gap-1.5"
              style={
                showSafeArea
                  ? { borderColor: '#f59e0b', background: '#fffbeb', color: '#92400e' }
                  : undefined
              }
            >
              <ShieldAlert size={13} />
              <span>Safe Area</span>
            </button>
          </>
        ) : null
      }
      onReset={activeModeTab === 'live' ? () => setMdxSource(CANONICAL_COMPILER_SAMPLE_MDX) : undefined}
      onCopy={activeModeTab === 'live' ? () => void handleCopy() : () => void handleCopyCli()}
      copied={activeModeTab === 'live' ? copied : copiedCli}
      copyLabel={activeModeTab === 'live' ? 'Copy MDX' : 'Copy CLI'}
      showSplitPane={activeModeTab === 'live'}
      editorFilename={CANONICAL_COMPILER_FILENAME}
      editorBadge="MDX + KaTeX"
      editorError={errorText}
      editorSlot={
        <textarea
          value={mdxSource}
          onChange={(e) => setMdxSource(e.target.value)}
          spellCheck={false}
        />
      }
      editorFooter={
        <div className="flex items-center justify-between gap-2">
          <span className="truncate">
            Frontmatter: <strong className="text-slate-800">{parsed.frontmatter.title}</strong>
          </span>
          <span className="ws-mono shrink-0">theme: {parsed.frontmatter.theme}</span>
        </div>
      }
      previewSlot={
        <div className="flex flex-col justify-center flex-1 gap-3">
          <div
            className="relative mx-auto w-full rounded-xl overflow-hidden shadow-md ring-1 ring-slate-300/80 bg-white"
            style={{ maxWidth: 680 }}
          >
            {renderMode === 'player' ? (
              <Player
                key={`${previewAspect}-${fps}-${durationInFrames}-${parsed.frontmatter.theme}`}
                component={LiveComposition}
                durationInFrames={durationInFrames}
                compositionWidth={spec.w}
                compositionHeight={spec.h}
                fps={fps}
                initialFrame={Math.min(45, Math.max(0, durationInFrames - 1))}
                controls
                loop
                style={{ width: '100%', aspectRatio: `${spec.w} / ${spec.h}` }}
              />
            ) : (
              <div className="relative overflow-hidden" style={{ aspectRatio: `${spec.w} / ${spec.h}` }}>
                <StaticFrameProvider
                  frame={clampedFrame}
                  width={spec.w}
                  height={spec.h}
                  fps={fps}
                >
                  <div
                    style={{
                      width: spec.w,
                      height: spec.h,
                      transform: `scale(${Math.min(680 / spec.w, 420 / spec.h)})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <LiveComposition />
                  </div>
                </StaticFrameProvider>
              </div>
            )}

            {showSafeArea && (
              <div
                className="pointer-events-none absolute border-2 border-dashed border-amber-400/90 rounded"
                style={{
                  top: previewAspect === '9:16' ? '10%' : '6%',
                  bottom: previewAspect === '9:16' ? '20%' : '10%',
                  left: '6%',
                  right: previewAspect === '9:16' ? '14%' : '6%',
                }}
              />
            )}
          </div>

          {renderMode === 'static' && (
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs">
              <span className="font-mono font-semibold text-slate-700 w-20">
                F{String(clampedFrame).padStart(4, '0')}
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(1, durationInFrames - 1)}
                step={1}
                value={clampedFrame}
                onChange={(e) => onStaticFrameChange(Number(e.target.value))}
                className="flex-1 accent-blue-600"
              />
              <span className="font-mono text-slate-500">{durationInFrames}f</span>
            </div>
          )}
        </div>
      }
      previewFooter={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>{spec.safeNote}</span>
          <span className="ws-mono">Aspect: {previewAspect} · @remotion/player</span>
        </div>
      }
      alternateSlot={
        <div className="max-w-3xl mx-auto rounded-xl border border-slate-200 bg-white p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="font-bold text-sm text-slate-900">Thông số & Tích hợp MP4 (Remotion CLI)</div>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-1.5 text-slate-600">
                <span>FPS:</span>
                <select
                  value={fps}
                  onChange={(e) => setFps(Number(e.target.value))}
                  className="rounded border border-slate-300 bg-white px-2 py-1 font-mono text-[11px] text-slate-800"
                >
                  <option value={24}>24</option>
                  <option value={30}>30</option>
                  <option value={60}>60</option>
                </select>
              </label>
              <label className="inline-flex items-center gap-1.5 text-slate-600">
                <span>Frames:</span>
                <input
                  type="number"
                  min={30}
                  max={3600}
                  value={durationInFrames}
                  onChange={(e) => setDurationInFrames(Math.max(30, Number(e.target.value) || 180))}
                  className="w-20 rounded border border-slate-300 bg-white px-2 py-1 font-mono text-[11px] text-slate-800"
                />
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
              <div className="text-[10px] text-slate-400">Độ phân giải</div>
              <div className="font-bold text-slate-900 mt-1">{spec.w}×{spec.h}</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
              <div className="text-[10px] text-slate-400">Tỷ lệ</div>
              <div className="font-bold text-slate-900 mt-1">{previewAspect} ({spec.label})</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
              <div className="text-[10px] text-slate-400">FPS</div>
              <div className="font-bold text-slate-900 mt-1">{fps} fps</div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
              <div className="text-[10px] text-slate-400">Thời lượng</div>
              <div className="font-bold text-slate-900 mt-1">{(durationInFrames / fps).toFixed(1)}s ({durationInFrames}f)</div>
            </div>
          </div>
          <pre
            className="rounded-xl p-4 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap break-all"
            style={{
              background: 'var(--ws-bg-muted)',
              border: '1px solid var(--ws-border)',
              color: 'var(--ws-ink)',
            }}
          >
            {cliCommand}
          </pre>
        </div>
      }
    />
  );
}
