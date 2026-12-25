import type { FC, ReactNode } from 'react';
import type { StudioSnippets, StudioTemplateViewTab } from '../types.js';
import { StudioStateView } from './StudioStates.js';
import { StudioTabs, tabPanelProps } from './StudioTabs.js';
import { COPY_LABELS, useCopy } from './use-copy.js';

const VIEWS: readonly { readonly id: StudioTemplateViewTab; readonly label: string }[] = [
  { id: 'preview', label: 'Preview' },
  { id: 'mdx', label: 'MDX' },
  { id: 'jsx', label: 'JSX' },
];

export interface ViewTabsProps {
  readonly idBase: string;
  readonly view: StudioTemplateViewTab;
  readonly onSelect: (view: StudioTemplateViewTab) => void;
}

export const ViewTabs: FC<ViewTabsProps> = ({ idBase, view, onSelect }) => (
  <StudioTabs label="Phần xem" tabs={VIEWS} activeId={view} onSelect={onSelect} idBase={idBase} />
);

export interface StageViewProps {
  readonly idBase: string;
  readonly view: StudioTemplateViewTab;
  readonly snippets?: StudioSnippets;
  readonly children: ReactNode;
}

/** Sân khấu của một mục: bản xem, hoặc mã nhúng MDX, JSX của chính nó. */
export const StageView: FC<StageViewProps> = ({ idBase, view, snippets, children }) => {
  const [copyState, copy] = useCopy();
  const panel = snippets ? tabPanelProps(idBase, view) : { tabIndex: 0, role: 'region', 'aria-label': 'Bản xem' };
  if (view === 'preview') {
    return (
      <div className="ws-workbench-stage" {...panel}>
        {children}
      </div>
    );
  }
  const code = snippets?.[view];
  return (
    <div className="ws-workbench-stage ws-stage-code" {...panel}>
      {code ? (
        <>
          <button type="button" onClick={() => copy(code)} className="ws-btn ws-btn-outline">
            {COPY_LABELS[copyState]}
          </button>
          <pre className="ws-code-box">{code}</pre>
        </>
      ) : (
        <StudioStateView kind="empty" title={`Mục này chưa có mã ${view.toUpperCase()}`} />
      )}
    </div>
  );
};
