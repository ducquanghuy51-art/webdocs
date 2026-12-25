import type { FC } from 'react';
import type { StudioInspectorDrawerProps, StudioInspectorTab } from '../types.js';
import { StudioErrorBoundary, StudioStateView } from './StudioStates.js';
import { StudioTabs, tabPanelProps, useTabsId } from './StudioTabs.js';
import { IconClose } from './StudioIcons.js';
import { COPY_LABELS, useCopy } from './use-copy.js';

const TABS: readonly { readonly id: StudioInspectorTab; readonly label: string }[] = [
  { id: 'props', label: 'Props' },
  { id: 'usage', label: 'Cú pháp' },
  { id: 'schema', label: 'Schema' },
];

export const StudioInspectorDrawer: FC<StudioInspectorDrawerProps> = ({
  open,
  onClose,
  activeTab,
  onTabChange,
  propsPanel,
  codeText,
  codeTitle,
  customCodePanel,
  schemaRows = [],
  schemaPanel,
}) => {
  const idBase = useTabsId();
  const [copyState, copy] = useCopy();
  if (!open) return null;

  const usage =
    customCodePanel ??
    (codeText ? (
      <>
        <div className="ws-code-head">
          <span>{codeTitle}</span>
          <button type="button" onClick={() => copy(codeText)} className="ws-btn ws-btn-outline">
            {COPY_LABELS[copyState]}
          </button>
        </div>
        <pre className="ws-code-box" tabIndex={0}>
          {codeText}
        </pre>
      </>
    ) : (
      <StudioStateView kind="empty" title="Mục này chưa có đoạn mã mẫu" />
    ));

  const schema =
    schemaPanel ??
    (schemaRows.length > 0 ? (
      <dl className="ws-schema-list" data-count={schemaRows.length}>
        {schemaRows.map((row) => (
          <div key={row.name} className="ws-schema-row" data-item-id={row.name}>
            <dt>
              <code className="ws-mono">{row.name}</code>
              <span className="ws-schema-type ws-mono">{row.type}</span>
              {row.required ? <span className="ws-schema-req">bắt buộc</span> : null}
            </dt>
            {row.description ? <dd>{row.description}</dd> : null}
          </div>
        ))}
      </dl>
    ) : (
      <StudioStateView kind="empty" title="Mục này chưa có đặc tả dữ liệu" />
    ));

  const panels: Readonly<Record<StudioInspectorTab, typeof usage>> = {
    props: propsPanel ?? <StudioStateView kind="empty" title="Mục này không có thuộc tính để chỉnh" />,
    usage,
    schema,
  };

  return (
    <aside className="ws-inspector" aria-label="Bảng thông tin" data-studio-region="inspector">
      <div className="ws-inspector-head">
        <StudioTabs look="line" label="Bảng thông tin" tabs={TABS} activeId={activeTab} onSelect={onTabChange} idBase={idBase} />
        {onClose ? (
          <button type="button" onClick={onClose} aria-label="Đóng bảng thông tin" className="ws-btn ws-icon-btn ws-inspector-close">
            <IconClose />
          </button>
        ) : null}
      </div>
      <div className="ws-inspector-body" {...tabPanelProps(idBase, activeTab)}>
        <StudioErrorBoundary label="bảng thông tin" resetKey={`${activeTab}|${codeText ?? ''}`}>
          {panels[activeTab]}
        </StudioErrorBoundary>
      </div>
    </aside>
  );
};
