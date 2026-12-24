import { useEffect, useState, type ReactNode } from 'react';
import { BookOpenText, Check, Copy, X } from 'lucide-react';
import agentsRawContent from '../../../AGENTS.md?raw';

export interface AgentsDocViewerProps {
  open: boolean;
  onClose: () => void;
}

function renderInlineCodeOnly(text: string): ReactNode[] {
  const tokens = text.split(/(`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-900 border border-zinc-200/80 font-normal"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

function renderInlineFormatting(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-zinc-950">
          {renderInlineCodeOnly(token.slice(2, -2))}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-900 border border-zinc-200/80"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

function renderMarkdownBlocks(markdown: string): ReactNode[] {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip blank lines
    if (line.trim() === '') {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^\s*---\s*$/.test(line)) {
      blocks.push(<hr key={`hr-${i}`} className="my-6 border-zinc-200" />);
      i += 1;
      continue;
    }

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      const startIdx = i;
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre
          key={`code-${startIdx}`}
          className="my-4 p-4 rounded-xl bg-zinc-950 text-zinc-100 font-mono text-[12.5px] leading-[1.65] overflow-x-auto"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    // Table block
    if (line.trim().startsWith('|') && i + 1 < lines.length && lines[i + 1].includes('---')) {
      const startIdx = i;
      const headerCells = line
        .trim()
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      i += 2; // skip separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(
          lines[i]
            .trim()
            .slice(1, -1)
            .split('|')
            .map((c) => c.trim()),
        );
        i += 1;
      }
      blocks.push(
        <div
          key={`table-${startIdx}`}
          className="my-4 overflow-x-auto rounded-lg border border-zinc-200"
        >
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-zinc-50 border-b border-zinc-200">
              <tr>
                {headerCells.map((cell, cIdx) => (
                  <th key={cIdx} className="px-3.5 py-2.5 font-semibold text-zinc-900">
                    {renderInlineFormatting(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 bg-white">
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3.5 py-2.5 text-zinc-700 align-top">
                      {renderInlineFormatting(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Headings
    if (line.startsWith('# ')) {
      blocks.push(
        <h1
          key={`h1-${i}`}
          className="text-[24px] font-bold tracking-[-0.02em] text-zinc-950 mb-3"
        >
          {renderInlineFormatting(line.slice(2))}
        </h1>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="text-[18px] font-bold tracking-[-0.015em] text-zinc-950 mt-7 mb-3"
        >
          {renderInlineFormatting(line.slice(3))}
        </h2>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('### ')) {
      blocks.push(
        <h3 key={`h3-${i}`} className="text-[14.5px] font-semibold text-zinc-900 mt-5 mb-2">
          {renderInlineFormatting(line.slice(4))}
        </h3>,
      );
      i += 1;
      continue;
    }

    // Bullet / checklist list
    if (/^\s*-\s+/.test(line)) {
      const startIdx = i;
      const items: { text: string; isCheck: boolean; indent: boolean }[] = [];
      while (i < lines.length && (/^\s*-\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
        const cur = lines[i];
        if (/^\s*-\s+/.test(cur)) {
          const indent = cur.search(/\S/) >= 2;
          const stripped = cur.replace(/^\s*-\s+/, '');
          const isCheck = stripped.startsWith('[ ] ');
          items.push({
            text: isCheck ? stripped.slice(4) : stripped,
            isCheck,
            indent,
          });
        } else if (items.length > 0) {
          items[items.length - 1].text += ` ${cur.trim()}`;
        }
        i += 1;
      }

      blocks.push(
        <ul key={`ul-${startIdx}`} className="my-3 space-y-2 text-[14px] leading-[1.65] text-zinc-700">
          {items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className={`flex items-start gap-2.5 ${item.indent ? 'ml-6' : ''}`}
            >
              {item.isCheck ? (
                <span
                  className="mt-1.5 w-3.5 h-3.5 rounded-[3px] border border-zinc-400 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <span
                  className="mt-2.5 w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{renderInlineFormatting(item.text)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Numbered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const startIdx = i;
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol
          key={`ol-${startIdx}`}
          className="my-3 ml-5 list-decimal space-y-1.5 text-[14px] leading-[1.65] text-zinc-700"
        >
          {items.map((item, itemIdx) => (
            <li key={itemIdx}>{renderInlineFormatting(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    const startIdx = i;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !/^\s*---\s*$/.test(lines[i]) &&
      !/^\s*-\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !lines[i].trim().startsWith('|')
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={`p-${startIdx}`} className="my-3 text-[14px] leading-[1.7] text-zinc-700">
        {renderInlineFormatting(paraLines.join(' '))}
      </p>,
    );
  }

  return blocks;
}

export function AgentsDocViewer({ open, onClose }: AgentsDocViewerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(agentsRawContent);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tài liệu quy chuẩn kiến trúc AGENTS.md"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-zinc-950/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[760px] h-full bg-white shadow-2xl border-l border-zinc-200 flex flex-col">
        {/* Drawer Header */}
        <header className="h-14 px-6 border-b border-zinc-200 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <BookOpenText className="w-4 h-4 text-zinc-700 shrink-0" />
            <span className="font-mono text-[13.5px] font-semibold text-zinc-950 truncate">
              AGENTS.md
            </span>
            <span className="text-[12px] text-zinc-400 hidden sm:inline">
              · Quy chuẩn kiến trúc thư viện
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-200 text-[12px] font-medium text-zinc-700 hover:bg-zinc-50 transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Đã sao chép
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Sao chép Markdown
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng tài liệu AGENTS.md"
              className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Rendered Document */}
        <article className="flex-1 overflow-y-auto px-6 sm:px-8 py-7">
          {renderMarkdownBlocks(agentsRawContent)}
        </article>
      </div>
    </div>
  );
}
