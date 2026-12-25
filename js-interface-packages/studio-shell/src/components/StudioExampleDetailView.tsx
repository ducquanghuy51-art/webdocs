import { useState, type FC } from 'react';
import { foldText } from '../search-text.js';
import type { StudioExampleCodeTab, StudioExampleDetailViewProps, StudioExampleViewMode } from '../types.js';
import { StudioErrorBoundary, StudioStateView } from './StudioStates.js';
import { StudioSearchField } from './StudioSearchField.js';
import { StudioSegmented } from './StudioSegmented.js';
import { StudioTabs, tabPanelProps, useTabsId } from './StudioTabs.js';
import { COPY_LABELS, useCopy } from './use-copy.js';

const VIEW_MODES: readonly { readonly id: StudioExampleViewMode; readonly label: string }[] = [
  { id: 'preview', label: 'Preview' },
  { id: 'split', label: 'Chia đôi' },
  { id: 'code', label: 'Mã' },
];

const CODE_TABS: readonly { readonly id: StudioExampleCodeTab; readonly label: string; readonly filename: string }[] = [
  { id: 'compute', label: 'Tính toán', filename: 'example.compute.ts' },
  { id: 'interface', label: 'JSX', filename: 'example.interface.tsx' },
  { id: 'mdx', label: 'MDX', filename: 'example.mdx' },
  { id: 'runtime', label: 'Kết quả', filename: 'runtime.output.json' },
];

const CodePanel: FC<Pick<StudioExampleDetailViewProps, 'codeSources' | 'codeFilenameMap'>> = ({
  codeSources,
  codeFilenameMap,
}) => {
  const [tab, setTab] = useState<StudioExampleCodeTab>('compute');
  const [query, setQuery] = useState('');
  const [copyState, copy] = useCopy();
  const idBase = useTabsId();

  const code = codeSources?.[tab]?.trim() ? codeSources[tab] : undefined;
  const lines = code?.split('\n') ?? [];
  const wanted = foldText(query.trim());
  const shown = wanted ? lines.filter((line) => foldText(line).includes(wanted)) : lines;
  const filename = codeFilenameMap?.[tab] ?? CODE_TABS.find((entry) => entry.id === tab)!.filename;

  return (
    <aside className="ws-exd-code" aria-label="Mã nguồn của ví dụ">
      <StudioTabs look="line" label="Mã nguồn" tabs={CODE_TABS} activeId={tab} onSelect={setTab} idBase={idBase} />
      <div className="ws-code-head">
        <span className="ws-mono" title={`${lines.length} dòng`}>
          {filename}
        </span>
        <StudioSearchField value={query} onChange={setQuery} label="Tìm trong mã" />
        <button type="button" disabled={!code} onClick={() => code && copy(code)} className="ws-btn ws-btn-outline">
          {COPY_LABELS[copyState]}
        </button>
      </div>
      <div className="ws-exd-code-body" {...tabPanelProps(idBase, tab)}>
        {!code ? (
          <StudioStateView kind="empty" title="Ví dụ này chưa có phần mã này" />
        ) : shown.length === 0 ? (
          <StudioStateView kind="empty" title={`Không có dòng nào chứa “${query.trim()}”`} />
        ) : (
          <pre>{shown.join('\n')}</pre>
        )}
      </div>
    </aside>
  );
};

export const StudioExampleDetailView: FC<StudioExampleDetailViewProps> = ({
  title,
  onBack,
  secondaryBackLabel,
  onSecondaryBack,
  badges = [],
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
  const mode = viewMode ?? internalMode;

  return (
    <div className="ws-exd" data-studio-example-detail={mode}>
      <div className="ws-stage-head">
        <div className="ws-btn-pair">
          <button type="button" onClick={onBack} data-studio-control="back" className="ws-btn ws-btn-outline">
            ← Ví dụ
          </button>
          {secondaryBackLabel && onSecondaryBack ? (
            <button type="button" onClick={onSecondaryBack} className="ws-btn ws-btn-outline">
              {secondaryBackLabel}
            </button>
          ) : null}
        </div>
        <div className="ws-stage-title">
          <h1 title={title}>{title}</h1>
          <p className="ws-stage-sub">
            <span className="ws-item-meta">{[metaText, ...badges.slice(0, 3)].filter(Boolean).join(' · ')}</span>
          </p>
        </div>
        <div className="ws-stage-tools">
          <StudioSegmented
            label="Cách xem ví dụ"
            options={VIEW_MODES}
            activeId={mode}
            onSelect={onViewModeChange ?? setInternalMode}
          />
          {onPrev || onNext ? (
            <div className="ws-btn-pair" role="group" aria-label="Chuyển ví dụ">
              <button type="button" disabled={!hasPrev} onClick={onPrev} data-studio-control="prev" className="ws-btn ws-btn-outline">
                Trước
              </button>
              <button type="button" disabled={!hasNext} onClick={onNext} data-studio-control="next" className="ws-btn ws-btn-outline">
                Sau
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <div className={`ws-exd-grid ws-exd-grid-${mode}`}>
        {mode !== 'code' ? (
          <div className="ws-exd-stage-col">
            <div className="ws-exd-stage-box" tabIndex={0} role="region" aria-label="Bản xem">
              <StudioErrorBoundary label={title} resetKey={title}>
                {children}
              </StudioErrorBoundary>
            </div>
            {stageFooter ? (
              <div className="ws-stage-footer" data-ws-varies="stage-controls">
                {stageFooter}
              </div>
            ) : null}
          </div>
        ) : null}
        {mode === 'preview' ? null : customInspector ? (
          <div className="ws-exd-custom">{customInspector}</div>
        ) : (
          <CodePanel codeSources={codeSources} codeFilenameMap={codeFilenameMap} />
        )}
      </div>
    </div>
  );
};
