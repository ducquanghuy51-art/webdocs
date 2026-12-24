import { Check, Copy, Pencil, Eye, Play } from 'lucide-react';
import { useState } from 'react';
import { tokenizeJsCode } from '../../runtime/codeHighlighter';

interface JsCodeBlockProps {
  code: string;
  caption?: string;
  editable?: boolean;
  isEditing?: boolean;
  onToggleEdit?: () => void;
  onChangeCode?: (value: string) => void;
  onRun?: () => void;
  maxHeight?: boolean;
}

const TOKEN_CLASSES: Record<string, string> = {
  keyword: 'text-purple-600 dark:text-purple-400 font-medium',
  string: 'text-emerald-700 dark:text-emerald-400',
  number: 'text-amber-600 dark:text-amber-400',
  comment: 'text-neutral-500 dark:text-neutral-400 italic',
  identifier: 'text-neutral-800 dark:text-neutral-200',
  plain: 'text-neutral-700 dark:text-neutral-300',
};

export function JsCodeBlock({
  code,
  caption,
  editable = false,
  isEditing = false,
  onToggleEdit,
  onChangeCode,
  onRun,
  maxHeight = false,
}: JsCodeBlockProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    window.setTimeout(() => setCopyStatus('idle'), 1800);
  }

  const tokens = tokenizeJsCode(code);

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-neutral-200 bg-neutral-50/70 px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-900/60 sm:px-4">
        <span className="min-w-0 text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {caption ?? 'JavaScript / ESM'}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {editable && onToggleEdit && (
            <button
              type="button"
              aria-pressed={isEditing}
              aria-label={isEditing ? 'Hiển thị code đã tô màu' : 'Chỉnh sửa code'}
              onClick={onToggleEdit}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              {isEditing ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem highlight</span>
                </>
              ) : (
                <>
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Chỉnh sửa</span>
                </>
              )}
            </button>
          )}
          {onRun && (
            <button
              type="button"
              onClick={onRun}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:text-[#08111F] dark:hover:bg-blue-400"
            >
              <Play aria-hidden="true" className="h-3.5 w-3.5" />
              Chạy code
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            aria-label={
              copyStatus === 'copied'
                ? 'Đã chép code'
                : copyStatus === 'failed'
                  ? 'Không thể chép code'
                  : 'Sao chép code'
            }
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-neutral-200 dark:hover:bg-neutral-800"
          >
            {copyStatus === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Đã chép</span>
              </>
            ) : copyStatus === 'failed' ? (
              <>
                <Copy className="w-3.5 h-3.5 text-rose-600" />
                <span>Không thể chép</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Sao chép</span>
              </>
            )}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copyStatus === 'copied'
              ? 'Đã chép code vào clipboard.'
              : copyStatus === 'failed'
                ? 'Không thể truy cập clipboard. Hãy chọn và sao chép code thủ công.'
                : ''}
          </span>
        </div>
      </div>

      {isEditing && onChangeCode ? (
        <textarea
          aria-label={caption ?? 'Code JavaScript'}
          value={code}
          onChange={(e) => onChangeCode(e.target.value)}
          spellCheck={false}
          rows={Math.max(5, code.split('\n').length + 1)}
          className={`w-full resize-y bg-transparent p-4 font-mono text-xs leading-relaxed text-neutral-900 focus:outline-none dark:text-neutral-100 sm:text-sm ${maxHeight ? 'js-code-scroll' : ''}`}
        />
      ) : (
        <pre tabIndex={0} aria-label="Khung cuộn mã nguồn" role="region" className={`atlas-focus-ring p-4 font-mono text-xs leading-relaxed sm:text-sm ${maxHeight ? 'js-code-scroll' : 'overflow-x-auto'}`}>
          <code>
            {tokens.map((tok, idx) => (
              <span key={idx} className={TOKEN_CLASSES[tok.type]}>
                {tok.value}
              </span>
            ))}
          </code>
        </pre>
      )}
    </div>
  );
}
