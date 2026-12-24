import {Check, Copy, X} from 'lucide-react';
import type {ShowcaseItem} from '../registry';
import type {ComponentUsage} from '../sourceAnalysis';

export interface SourceCodeDialogProps {
  item: ShowcaseItem;
  sourceCode: string | null;
  sourceError: string | null;
  sourceCopied: boolean;
  componentUsages: ComponentUsage[];
  onCopySource: () => void;
  onClose: () => void;
}

export function SourceCodeDialog({
  item,
  sourceCode,
  sourceError,
  sourceCopied,
  componentUsages,
  onCopySource,
  onClose,
}: SourceCodeDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 p-4 sm:p-8 flex items-center justify-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="source-dialog-title"
        className="w-full max-w-7xl max-h-[92vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        <header className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-200">
          <div className="min-w-0">
            <h2
              id="source-dialog-title"
              className="text-base font-semibold text-slate-900 truncate"
            >
              Code thực tế &amp; đầu vào · {item.name}
            </h2>
            <p className="text-xs text-slate-500 font-mono mt-1 truncate">
              {item.filePath}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onCopySource}
              disabled={!sourceCode}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-50 rounded-md"
            >
              {sourceCopied ? <Check size={14} /> : <Copy size={14} />}
              {sourceCopied ? 'Đã chép' : 'Chép mã nguồn'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="p-2 rounded-md hover:bg-slate-100 text-slate-600"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.8fr)] min-h-0 flex-1">
          <section className="min-h-0 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200">
            <div className="px-5 py-3 text-xs font-semibold text-slate-600 border-b border-slate-100">
              Mã nguồn đang chạy trong preview
            </div>
            <div className="overflow-auto min-h-0 flex-1 bg-slate-950">
              {sourceError ? (
                <p className="p-5 text-sm text-rose-300">{sourceError}</p>
              ) : sourceCode === null ? (
                <p className="p-5 text-sm text-slate-300">Đang tải mã nguồn…</p>
              ) : (
                <pre className="p-5 text-xs leading-relaxed text-slate-100 whitespace-pre">
                  <code>{sourceCode}</code>
                </pre>
              )}
            </div>
          </section>

          <aside className="min-h-0 overflow-auto p-5 sm:p-6 space-y-6">
            <section>
              <h3 className="text-sm font-semibold text-slate-900">
                {item.libraryId === 'examples'
                  ? 'Component được dùng & props đã truyền'
                  : 'Các đầu vào component nhận'}
              </h3>
              {sourceCode === null ? (
                <p className="mt-2 text-xs text-slate-500">
                  Danh sách sẽ hiện cùng mã nguồn.
                </p>
              ) : componentUsages.length > 0 ? (
                <ul className="mt-3 space-y-3">
                  {componentUsages.map((usage) => (
                    <li
                      key={usage.name}
                      className="rounded-lg border border-slate-200 p-3"
                    >
                      <div className="font-mono text-sm font-semibold text-indigo-700">
                        &lt;{usage.name} /&gt;
                      </div>
                      <div className="mt-2 text-xs text-slate-500">
                        {item.libraryId === 'examples'
                          ? 'Props xuất hiện trong JSX:'
                          : 'Props được component hỗ trợ:'}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {usage.props.length > 0 ? (
                          usage.props.map((prop) => (
                            <code
                              key={prop}
                              className="rounded bg-slate-100 px-1.5 py-1 text-[11px] text-slate-700"
                            >
                              {prop}
                            </code>
                          ))
                        ) : (
                          <span className="text-xs text-slate-500">
                            Không có prop truyền trực tiếp
                          </span>
                        )}
                      </div>
                      {item.libraryId !== 'examples' && (
                        <dl className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                          {item.props.map((prop) => (
                            <div key={prop.name}>
                              <dt className="font-mono text-xs text-slate-800">
                                {prop.name}: {prop.type}
                              </dt>
                              <dd className="text-xs text-slate-500 mt-0.5">
                                {prop.description}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-slate-500">
                  Không tìm thấy component JSX được import từ thư viện trong tệp
                  này.
                </p>
              )}
            </section>

            {item.libraryId === 'examples' && (
              <section className="border-t border-slate-200 pt-5">
                <h3 className="text-sm font-semibold text-slate-900">
                  Hàm backend tự đặt ngoài fast*
                </h3>
                {item.customBackendHelpers &&
                item.customBackendHelpers.length > 0 ? (
                  <ul className="mt-3 space-y-2.5">
                    {item.customBackendHelpers.map((helper) => (
                      <li
                        key={helper.name}
                        className="rounded-lg border border-amber-200 bg-amber-50/50 p-3"
                      >
                        <div className="font-mono text-xs font-semibold text-amber-800">
                          {helper.name}
                        </div>
                        <p className="mt-1 text-xs text-slate-700">
                          {helper.purpose}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          Lý do: {helper.reasonNotInFast}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-emerald-700">
                    Không có (dùng trực tiếp API từ fast*).
                  </p>
                )}
              </section>
            )}

            <section className="border-t border-slate-200 pt-5">
              <h3 className="text-sm font-semibold text-slate-900">
                Cú pháp sử dụng
              </h3>
              <pre className="mt-3 max-h-64 overflow-auto rounded-lg bg-slate-900 p-3 text-[11px] leading-relaxed text-slate-100">
                <code>{item.usageCode}</code>
              </pre>
            </section>
          </aside>
        </div>
      </section>
    </div>
  );
}
