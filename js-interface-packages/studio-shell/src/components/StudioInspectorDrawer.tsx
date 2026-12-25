import { useState, type FC } from 'react';
import type { StudioInspectorDrawerProps } from '../types.js';

export const StudioInspectorDrawer: FC<StudioInspectorDrawerProps> = ({
  open,
  activeTab,
  onTabChange,
  propsPanel,
  codeText,
  codeTitle = 'Mã nguồn / Usage (JSX / MDX)',
  customCodePanel,
  schemaRows,
  schemaPanel,
}) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const isPropsTab = activeTab === 'props';
  const isSchemaTab = activeTab === 'schema';
  const isUsageTab = activeTab === 'usage' || activeTab === 'code';

  const handleCopy = () => {
    if (!codeText) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(codeText);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <aside className="ws-inspector" aria-label="Inspector chi tiết">
      <div className="ws-inspector-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={isPropsTab}
          onClick={() => onTabChange('props')}
          className={`ws-btn ws-ins-tab ${isPropsTab ? 'ws-active' : ''}`}
        >
          Props &amp; Đầu vào
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isUsageTab}
          onClick={() => onTabChange('usage')}
          className={`ws-btn ws-ins-tab ${isUsageTab ? 'ws-active' : ''}`}
        >
          Cú pháp
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isSchemaTab}
          onClick={() => onTabChange('schema')}
          className={`ws-btn ws-ins-tab ${isSchemaTab ? 'ws-active' : ''}`}
        >
          Schema
        </button>
      </div>

      <div className="ws-inspector-body">
        {isPropsTab ? (
          propsPanel ?? (
            <div style={{ fontSize: 12.5, color: 'var(--ws-ink-3)' }}>
              Chọn một mẫu hoặc component để chỉnh sửa props trực tiếp.
            </div>
          )
        ) : isSchemaTab ? (
          schemaPanel ? (
            schemaPanel
          ) : schemaRows && schemaRows.length > 0 ? (
            <div className="ws-schema-list">
              {schemaRows.map((row) => (
                <div key={row.name} className="ws-schema-row">
                  <div className="ws-schema-head">
                    <code className="ws-mono">{row.name}</code>
                    <span className="ws-schema-type ws-mono">{row.type}</span>
                    {row.required ? <span className="ws-schema-req">bắt buộc</span> : null}
                  </div>
                  {row.description ? (
                    <div className="ws-schema-desc">{row.description}</div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 12.5, color: 'var(--ws-ink-3)' }}>
              Chưa có đặc tả schema cho mục đang chọn.
            </div>
          )
        ) : customCodePanel ? (
          customCodePanel
        ) : (
          <>
            <div style={{ fontSize: 12, color: 'var(--ws-ink-3)' }}>{codeTitle}</div>
            <pre className="ws-code-box" style={{ margin: 0 }}>
              {codeText ?? '// Chưa có đoạn mã cho mục đang chọn.'}
            </pre>
            {codeText ? (
              <button type="button" onClick={handleCopy} className="ws-btn ws-btn-outline">
                {copied ? 'Đã sao chép ✓' : 'Sao chép đoạn mã'}
              </button>
            ) : null}
          </>
        )}
      </div>
    </aside>
  );
};
