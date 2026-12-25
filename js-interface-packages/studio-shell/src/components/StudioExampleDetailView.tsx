import { useMemo, useState, type FC } from 'react';
import type {
  StudioExampleCodeTab,
  StudioExampleDetailViewProps,
  StudioExampleViewMode,
} from '../types.js';

const CODE_TABS: readonly { readonly id: StudioExampleCodeTab; readonly label: string }[] = [
  { id: 'compute', label: 'js-compute' },
  { id: 'interface', label: 'js-interface' },
  { id: 'mdx', label: 'MDX' },
  { id: 'runtime', label: 'Runtime' },
];

export const StudioExampleDetailView: FC<StudioExampleDetailViewProps> = ({
  title,
  backLabel = '← Quay lại Gallery',
  onBack,
  secondaryBackLabel,
  onSecondaryBack,
  badges,
  metaText,
  defaultViewMode = 'split',
  viewMode,
  onViewModeChange,
  hasPrev = false,
  hasNext = false,
  onPrev,
  onNext,
  codeSources,
  codeFilenameMap,
  customInspector,
  stageFooter,
  children,
}) => {
  const [internalMode, setInternalMode] = useState<StudioExampleViewMode>(defaultViewMode);
  const [activeTab, setActiveTab] = useState<StudioExampleCodeTab>('compute');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const currentMode = viewMode ?? internalMode;
  const setMode = (next: StudioExampleViewMode) => {
    if (onViewModeChange) onViewModeChange(next);
    else setInternalMode(next);
  };

  const activeCode = useMemo(() => {
    const raw = codeSources?.[activeTab];
    return raw && raw.trim().length > 0
      ? raw
      : `// Chưa có mã nguồn cho tab "${activeTab}" của ví dụ này.`;
  }, [codeSources, activeTab]);

  const filteredCode = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeCode;
    return activeCode
      .split('\n')
      .filter((line) => line.toLowerCase().includes(q))
      .join('\n');
  }, [activeCode, searchQuery]);

  const lineCount = activeCode.split('\n').length;
  const activeFilename =
    codeFilenameMap?.[activeTab] ??
    (activeTab === 'compute'
      ? 'example.compute.ts'
      : activeTab === 'interface'
        ? 'example.interface.tsx'
        : activeTab === 'mdx'
          ? 'example.mdx'
          : 'runtime.output.json');

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(activeCode);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="ws-exd-wrap" data-studio-example-detail={currentMode}>
      <div className="ws-exd-subbar">
        <div className="ws-exd-subbar-left">
          <button type="button" onClick={onBack} className="ws-btn ws-btn-outline ws-exd-back">
            {backLabel}
          </button>
          {secondaryBackLabel && onSecondaryBack ? (
            <button
              type="button"
              onClick={onSecondaryBack}
              className="ws-btn ws-btn-outline ws-exd-back"
            >
              {secondaryBackLabel}
            </button>
          ) : null}
          <span className="ws-exd-title" title={title}>
            {title}
          </span>
          {badges && badges.length > 0 ? (
            <div className="ws-exd-badges">
              {badges.slice(0, 3).map((b) => (
                <span key={b} className="ws-ex-badge-theme ws-mono">
                  {b}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="ws-exd-subbar-right">
          {metaText ? <span className="ws-exd-meta ws-mono">{metaText}</span> : null}

          <div className="ws-tpl-tabs" role="tablist" aria-label="Chế độ xem ví dụ">
            {(
              [
                ['preview', 'Preview'],
                ['split', 'Chia đôi'],
                ['code', 'Code'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={currentMode === id}
                onClick={() => setMode(id)}
                className={`ws-tpl-tab ${currentMode === id ? 'ws-active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>

          {onPrev || onNext ? (
            <div className="ws-exd-nav">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={onPrev}
                aria-label="Ví dụ trước"
                className="ws-btn ws-icon-btn ws-exd-nav-btn"
              >
                ‹
              </button>
              <button
                type="button"
                disabled={!hasNext}
                onClick={onNext}
                aria-label="Ví dụ kế tiếp"
                className="ws-btn ws-icon-btn ws-exd-nav-btn"
              >
                ›
              </button>
            </div>
          ) : null}

          <button type="button" onClick={handleCopy} className="ws-btn ws-btn-outline">
            {copied ? 'Đã sao chép ✓' : 'Sao chép'}
          </button>
        </div>
      </div>

      <div
        className={`ws-exd-grid ${
          currentMode === 'preview'
            ? 'ws-exd-grid--preview'
            : currentMode === 'code'
              ? 'ws-exd-grid--code'
              : 'ws-exd-grid--split'
        }`}
      >
        {currentMode !== 'code' ? (
          <div className="ws-exd-stage-col">
            <div className="ws-exd-stage-box">{children}</div>
            {stageFooter ? <div className="ws-exd-stage-footer">{stageFooter}</div> : null}
          </div>
        ) : null}

        {currentMode !== 'preview' ? (
          customInspector ? (
            <div className="ws-exd-code-col">{customInspector}</div>
          ) : (
            <aside className="ws-exd-code-col ws-exd-inspector" aria-label="Code & Compute Inspector">
              <div className="ws-exd-code-tabs" role="tablist">
                {CODE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`ws-exd-code-tab ${activeTab === tab.id ? 'ws-active' : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="ws-exd-code-meta">
                <span className="ws-mono ws-exd-filename">{activeFilename}</span>
                <div className="ws-exd-code-tools">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm trong mã..."
                    aria-label="Tìm trong mã"
                    className="ws-exd-code-search"
                  />
                  <span className="ws-mono ws-exd-lines">{lineCount} dòng</span>
                </div>
              </div>

              <pre className="ws-exd-code-pre">{filteredCode || '// Không tìm thấy dòng khớp.'}</pre>
            </aside>
          )
        ) : null}
      </div>
    </div>
  );
};
