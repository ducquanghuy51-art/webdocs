import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Loader2,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { runInSandbox, type SandboxRunResult } from '../../runtime/workerRunner';

interface JsLiveRunnerProps {
  packageId: string;
  code: string;
  isInternal?: boolean;
  isType?: boolean;
  externalRunTrigger?: number;
  showRunButton?: boolean;
}

type PreviewTab = 'svg' | 'canvas' | 'scene-ir' | 'metrics' | 'table' | 'swatches' | 'json';

const ATLAS_THEME_OPTIONS: Array<{ id: string; label: string }> = [
  { id: 'auto', label: 'Theme mặc định của code' },
  { id: 'sgk-vietnam', label: 'sgk-vietnam' },
  { id: 'nordic-textbook', label: 'nordic-textbook' },
  { id: 'ams-classic', label: 'ams-classic' },
  { id: 'swiss-editorial', label: 'swiss-editorial' },
  { id: 'architect-sketch', label: 'architect-sketch' },
  { id: 'manuscript-parchment', label: 'manuscript-parchment' },
  { id: 'exam-universal', label: 'exam-universal' },
  { id: 'blueprint-cad', label: 'blueprint-cad' },
  { id: 'chalkboard-atelier', label: 'chalkboard-atelier' },
  { id: 'cinema-dark', label: 'cinema-dark' },
  { id: 'obsidian-glass', label: 'obsidian-glass' },
  { id: 'risograph-studio', label: 'risograph-studio' },
];

const CANVAS_LOADERS: Record<string, () => Promise<Record<string, unknown>>> = {
  fastgeo: () => import('fastgeo/canvas') as Promise<Record<string, unknown>>,
  fastcalc: () => import('fastcalc/canvas') as Promise<Record<string, unknown>>,
  fastgraph: () => import('fastgraph/canvas') as Promise<Record<string, unknown>>,
  faststats: () => import('faststats/canvas') as Promise<Record<string, unknown>>,
  fastmechanicdynamics: () => import('fastmechanicdynamics/canvas') as Promise<Record<string, unknown>>,
  fastthermodynamics: () => import('fastthermodynamics/canvas') as Promise<Record<string, unknown>>,
  fastelectromagnetics: () => import('fastelectromagnetics/canvas') as Promise<Record<string, unknown>>,
  fastnuclearquantum: () => import('fastnuclearquantum/canvas') as Promise<Record<string, unknown>>,
  fastgeneralchemistry: () => import('fastgeneralchemistry/canvas') as Promise<Record<string, unknown>>,
  fastinorganicchemistry: () => import('fastinorganicchemistry/canvas') as Promise<Record<string, unknown>>,
  fastorganicchemistry: () => import('fastorganicchemistry/canvas') as Promise<Record<string, unknown>>,
  fastappliedchemistry: () => import('fastappliedchemistry/canvas') as Promise<Record<string, unknown>>,
};

export function JsLiveRunner({
  packageId,
  code,
  isInternal = false,
  isType = false,
  externalRunTrigger = 0,
  showRunButton = true,
}: JsLiveRunnerProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SandboxRunResult | null>(null);
  const [activeTab, setActiveTab] = useState<PreviewTab>('json');
  const [runNonce, setRunNonce] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState<string>('auto');
  const [isFullscreenSvg, setIsFullscreenSvg] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [canvasMode, setCanvasMode] = useState<'native' | 'raster'>('raster');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fullscreenDialogRef = useRef<HTMLDivElement | null>(null);
  const fullscreenTriggerRef = useRef<HTMLButtonElement | null>(null);
  const fullscreenCloseRef = useRef<HTMLButtonElement | null>(null);
  const resultsPanelId = `runner-results-${packageId}`;

  useEffect(() => {
    if (externalRunTrigger > 0) {
      setRunNonce((n) => n + 1);
    }
  }, [externalRunTrigger]);

  useEffect(() => {
    if (!isFullscreenSvg) return;

    fullscreenCloseRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsFullscreenSvg(false);
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = fullscreenDialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.requestAnimationFrame(() => fullscreenTriggerRef.current?.focus());
    };
  }, [isFullscreenSvg]);

  useEffect(() => {
    if (isInternal || isType) {
      setResult(null);
      return;
    }

    let cancelled = false;
    setLoading(true);

    const timer = window.setTimeout(() => {
      runInSandbox(code, {
        theme: selectedTheme !== 'auto' ? selectedTheme : undefined,
      }).then((res) => {
        if (cancelled) return;
        setResult(res);
        setLoading(false);
        if (res.ok) {
          if (res.svg) setActiveTab('svg');
          else if (res.sceneIrJson) setActiveTab('scene-ir');
          else if (res.table) setActiveTab('table');
          else if (res.swatches?.length) setActiveTab('swatches');
          else if (res.metrics?.length) setActiveTab('metrics');
          else setActiveTab('json');
        }
      });
    }, runNonce === 0 ? 0 : 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [code, isInternal, isType, runNonce, selectedTheme]);

  useEffect(() => {
    if (activeTab !== 'canvas' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;

    const drawSvgFallback = () => {
      if (!result?.svg) return;
      setCanvasMode('raster');
      const blob = new Blob([result.svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const scale = Math.min(canvas.width / img.width, canvas.height / img.height, 1);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
        URL.revokeObjectURL(url);
      };
      img.onerror = () => URL.revokeObjectURL(url);
      img.src = url;
    };

    if (result?.sceneIr && CANVAS_LOADERS[packageId]) {
      CANVAS_LOADERS[packageId]()
        .then((mod) => {
          if (cancelled) return;
          if (typeof mod.renderCanvas === 'function') {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            (mod.renderCanvas as (scene: unknown, context: CanvasRenderingContext2D, opts?: Record<string, unknown>) => void)(
              result.sceneIr,
              ctx,
              selectedTheme !== 'auto' ? { theme: selectedTheme } : undefined
            );
            setCanvasMode('native');
            return;
          }
          drawSvgFallback();
        })
        .catch(() => {
          if (!cancelled) drawSvgFallback();
        });
    } else {
      drawSvgFallback();
    }

    return () => {
      cancelled = true;
    };
  }, [activeTab, packageId, result, selectedTheme]);

  if (isInternal) {
    return (
      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 p-4 text-xs text-neutral-500 dark:text-neutral-400">
        API nội bộ (<code>internal</code>) — không import trực tiếp từ ngoài gói.
      </div>
    );
  }

  if (isType) {
    return (
      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 p-4 text-xs text-neutral-500 dark:text-neutral-400">
        Hợp đồng kiểu tĩnh TypeScript (<code>type</code> / <code>interface</code>) — dùng để kiểm tra kiểu tại compile-time, không có giá trị thực thi runtime.
      </div>
    );
  }

  const availableTabs: Array<{ id: PreviewTab; label: string }> = [
    ...(result?.svg ? [{ id: 'svg' as const, label: 'SVG' }] : []),
    ...(result?.svg || result?.sceneIr ? [{ id: 'canvas' as const, label: 'Canvas' }] : []),
    ...(result?.sceneIrJson ? [{ id: 'scene-ir' as const, label: 'SceneIR' }] : []),
    ...(result?.metrics?.length ? [{ id: 'metrics' as const, label: 'Kết quả tính toán' }] : []),
    ...(result?.table ? [{ id: 'table' as const, label: 'Bảng biểu' }] : []),
    ...(result?.swatches?.length ? [{ id: 'swatches' as const, label: 'Bảng màu' }] : []),
    { id: 'json', label: 'Data / JSON' },
  ];

  const handleDownloadSvg = () => {
    if (!result?.svg) return;
    const blob = new Blob([result.svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${packageId}-preview.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    if (!result?.svg) return;
    const blob = new Blob([result.svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width || 640;
      c.height = img.height || 400;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0);
        const pngUrl = c.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = `${packageId}-preview.png`;
        a.click();
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  };

  const handleCopyJson = async () => {
    const payload = activeTab === 'scene-ir' ? result?.sceneIrJson : result?.json;
    if (!payload) return;
    await navigator.clipboard.writeText(payload);
    setCopiedJson(true);
    window.setTimeout(() => setCopiedJson(false), 1600);
  };

  return (
    <>
      <div
        aria-busy={loading}
        className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] overflow-hidden"
      >
        <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
            {loading ? (
              <Loader2 aria-hidden="true" className="w-3.5 h-3.5 animate-spin text-blue-600" />
            ) : result?.ok ? (
              <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <AlertCircle aria-hidden="true" className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
            )}
            <span>Sandbox ({packageId})</span>
            <span
              role="status"
              aria-live="polite"
              className={`font-medium ${loading ? 'text-blue-700 dark:text-blue-300' : result?.ok ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}
            >
              {loading ? 'Đang chạy' : result ? (result.ok ? 'Hoàn tất' : 'Có lỗi') : 'Chưa chạy'}
            </span>
            {result && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-neutral-200/70 dark:bg-neutral-800 font-mono text-[11px] text-neutral-600 dark:text-neutral-300">
                <Clock className="w-3 h-3" />
                {result.durationMs} ms
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {showRunButton && (
              <button
                type="button"
                onClick={() => setRunNonce((n) => n + 1)}
                title="Chạy lại (Ctrl+Enter)"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-3 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:text-[#08111F] dark:hover:bg-blue-400"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chạy lại</span>
              </button>
            )}

            {(Boolean(result?.svg || result?.sceneIr) || selectedTheme !== 'auto') && (
              <select
                aria-label="Chọn Theme render"
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value)}
                className="min-h-9 px-2 py-1 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs font-mono text-neutral-800 dark:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
              >
                {ATLAS_THEME_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            )}

            {result?.ok && (
              <div
                role="tablist"
                aria-label="Kiểu kết quả"
                aria-orientation="horizontal"
                className="flex flex-wrap items-center rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-0.5"
              >
                {availableTabs.map((tab, index) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`${resultsPanelId}-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={resultsPanelId}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(event) => {
                        let nextIndex: number | undefined;
                        if (event.key === 'ArrowRight') nextIndex = (index + 1) % availableTabs.length;
                        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + availableTabs.length) % availableTabs.length;
                        if (event.key === 'Home') nextIndex = 0;
                        if (event.key === 'End') nextIndex = availableTabs.length - 1;
                        if (nextIndex === undefined) return;
                        event.preventDefault();
                        const nextTab = availableTabs[nextIndex];
                        setActiveTab(nextTab.id);
                        event.currentTarget.parentElement
                          ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]
                          ?.focus();
                      }}
                      className={`min-h-9 rounded px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 dark:focus-visible:ring-offset-neutral-900 ${
                        isSelected
                          ? 'bg-blue-700 text-white dark:bg-blue-500 dark:text-[#08111F]'
                          : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}

          </div>
        </div>

        <div
          id={resultsPanelId}
          role={result?.ok ? 'tabpanel' : undefined}
          aria-labelledby={result?.ok ? `${resultsPanelId}-tab-${activeTab}` : undefined}
          tabIndex={result?.ok ? 0 : undefined}
          className="min-h-72 p-4 space-y-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          aria-live="off"
        >
          {loading && !result ? (
            <div className="flex min-h-64 flex-col gap-3" aria-hidden="true">
              <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                <Loader2 aria-hidden="true" className="w-3.5 h-3.5 animate-spin text-blue-600" />
                <span>Đang thực thi trong Web Worker...</span>
              </div>
              <div className="h-3 w-2/5 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="min-h-48 flex-1 animate-pulse rounded-lg border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50" />
            </div>
          ) : result && !result.ok ? (
            <div className="min-h-64 rounded-md border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 p-3 text-xs font-mono text-rose-700 dark:text-rose-300 space-y-1">
              <div className="font-semibold">
                {result.errorName ?? 'Error'}
                {result.errorCode ? ` [${result.errorCode}]` : ''}
              </div>
              <div>{result.errorMessage}</div>
            </div>
          ) : result?.ok ? (
            <>
              {loading && (
                <p className="rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-800 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-200">
                  Đang chạy phiên bản mới; kết quả gần nhất vẫn hiển thị đến khi hoàn tất.
                </p>
              )}
              {(result.svg || result.json || result.sceneIrJson) && (
                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  {result.svg && (
                    <>
                      <button
                        type="button"
                        ref={fullscreenTriggerRef}
                        onClick={() => setIsFullscreenSvg(true)}
                        className="inline-flex min-h-9 items-center gap-1 px-2 rounded border border-neutral-300 dark:border-neutral-700 text-xs text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>Phóng to SVG</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadSvg}
                        className="inline-flex min-h-9 items-center gap-1 px-2 rounded border border-neutral-300 dark:border-neutral-700 text-xs text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
                      >
                        <Download className="w-3 h-3" />
                        <span>.svg</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadPng}
                        className="inline-flex min-h-9 items-center gap-1 px-2 rounded border border-neutral-300 dark:border-neutral-700 text-xs text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
                      >
                        <Download className="w-3 h-3" />
                        <span>.png</span>
                      </button>
                    </>
                  )}
                  {(result.json || result.sceneIrJson) && (
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="inline-flex min-h-9 items-center gap-1 px-2 rounded border border-neutral-300 dark:border-neutral-700 text-xs text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
                    >
                      {copiedJson ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedJson ? 'Đã copy' : 'Copy JSON'}</span>
                    </button>
                  )}
                </div>
              )}

              {activeTab === 'svg' && result.svg && (
                <div
                  className="flex justify-center overflow-auto p-2 bg-white rounded border border-neutral-100 dark:border-neutral-800"
                  dangerouslySetInnerHTML={{ __html: result.svg }}
                />
              )}

              {activeTab === 'canvas' && Boolean(result.svg || result.sceneIr) && (
                <div className="space-y-1.5">
                  <div className="flex justify-center bg-white rounded border border-neutral-100 dark:border-neutral-800 p-2">
                    <canvas ref={canvasRef} width={520} height={340} />
                  </div>
                        <div className="text-[11px] text-neutral-600 dark:text-neutral-300 text-right font-mono">
                    {canvasMode === 'native'
                      ? `CanvasDriver trực tiếp (${packageId}/canvas)`
                      : 'SVG raster fallback'}
                  </div>
                </div>
              )}

              {activeTab === 'scene-ir' && result.sceneIrJson && (
                <pre className="text-xs font-mono text-neutral-800 dark:text-neutral-200 overflow-x-auto max-h-96 leading-relaxed bg-neutral-50 dark:bg-neutral-900/60 p-3 rounded border border-neutral-200 dark:border-neutral-800">
                  {result.sceneIrJson}
                </pre>
              )}

              {activeTab === 'metrics' && result.metrics && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {result.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/60 px-3 py-2.5"
                    >
                      <div className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 truncate">
                        {m.label}
                      </div>
                      <div className="mt-1 text-base font-semibold font-mono text-blue-700 dark:text-blue-300 break-all">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'table' && result.table && (
                <div className="overflow-x-auto rounded border border-neutral-200 dark:border-neutral-800">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead className="bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300">
                      <tr>
                        {result.table.headers.map((h, i) => (
                          <th key={i} className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {result.table.rows.map((row, ri) => (
                        <tr key={ri} className="odd:bg-white even:bg-neutral-50/50 dark:odd:bg-[#111827] dark:even:bg-neutral-900/30">
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-3 py-2 border-b border-neutral-100 dark:border-neutral-800/70 font-mono text-neutral-800 dark:text-neutral-200">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'swatches' && result.swatches && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                  {result.swatches.map((sw) => (
                    <div
                      key={sw.label}
                      className="flex items-center gap-2.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 p-2"
                    >
                      <span
                        className="w-6 h-6 rounded border border-neutral-300 dark:border-neutral-700 shrink-0"
                        style={{ backgroundColor: sw.color }}
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                          {sw.label}
                        </div>
                        <div className="text-xs font-mono text-neutral-800 dark:text-neutral-200 truncate">
                          {sw.color}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'json' && (
                <pre className="text-xs font-mono text-neutral-800 dark:text-neutral-200 overflow-x-auto max-h-96 leading-relaxed">
                  {result.json}
                </pre>
              )}
            </>
          ) : null}
        </div>
      </div>

      {isFullscreenSvg && result?.svg && (
        <div
          role="presentation"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setIsFullscreenSvg(false)}
        >
          <div
            ref={fullscreenDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`fullscreen-svg-title-${packageId}`}
            className="relative max-w-5xl w-full max-h-[90vh] bg-white rounded-xl shadow-2xl border border-neutral-200 p-4 sm:p-6 overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-neutral-200">
              <span id={`fullscreen-svg-title-${packageId}`} className="text-xs font-mono text-neutral-700">
                SVG Fullscreen — {packageId} ({selectedTheme})
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="inline-flex min-h-10 items-center gap-1 px-2.5 rounded border border-neutral-300 text-xs text-neutral-800 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải .svg</span>
                </button>
                <button
                  type="button"
                  ref={fullscreenCloseRef}
                  onClick={() => setIsFullscreenSvg(false)}
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                  aria-label="Đóng toàn màn hình"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div
              className="flex justify-center"
              dangerouslySetInnerHTML={{ __html: result.svg }}
            />
          </div>
        </div>
      )}
    </>
  );
}
