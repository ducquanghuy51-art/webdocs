import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import {
  ComparisonSlideLayout,
  FocusSlideLayout,
  GridSlideLayout,
  SlideLayoutShell,
  SplitSlideLayout,
} from '../../../lib/layouts';
import { SlideThemeProvider } from '../../../lib/core/tokens';

export interface LayoutStageProps {
  readonly itemId: string;
  readonly activeThemeId: CanonicalShellThemeId;
}

export function LayoutStage({ itemId, activeThemeId }: LayoutStageProps) {
  const slotBox = (label: string, sub: string, accent = false) => (
    <div
      className={`rounded-lg border-2 border-dashed p-5 flex flex-col items-center justify-center text-center min-h-[140px] ${
        accent
          ? 'border-blue-400 bg-blue-50/70 text-blue-900'
          : 'border-zinc-300 bg-zinc-50 text-zinc-700'
      }`}
    >
      <div className="font-mono text-xs font-bold">{label}</div>
      <div className="text-xs opacity-75 mt-1">{sub}</div>
    </div>
  );
  return (
    <SlideThemeProvider theme={activeThemeId}>
      <div className="p-4 max-w-4xl mx-auto">
        {itemId === 'SplitSlideLayout' ? (
          <SplitSlideLayout
            ratio={[3, 2]}
            gap={16}
            primary={slotBox('primary (3)', 'Hình minh họa / Biểu đồ / Code', true)}
            secondary={slotBox('secondary (2)', 'Nội dung thuyết trình / Giải thích')}
          />
        ) : itemId === 'GridSlideLayout' ? (
          <GridSlideLayout
            columns={3}
            gap={16}
            items={['Khái niệm chính', 'Công thức', 'Ứng dụng', 'Lưu ý', 'Ví dụ', 'Tổng kết'].map((sub, index) => ({
              id: String(index),
              content: slotBox(`items[${index}]`, sub, index === 0),
            }))}
          />
        ) : itemId === 'FocusSlideLayout' ? (
          <FocusSlideLayout
            gap={16}
            focus={slotBox('focus (7)', 'Nội dung trọng tâm / Định lý / Biểu đồ lớn', true)}
            aside={slotBox('aside (3)', 'Ghi chú lề')}
          />
        ) : itemId === 'ComparisonSlideLayout' ? (
          <ComparisonSlideLayout
            gap={16}
            left={{ title: 'Phương án A', content: slotBox('left', 'Ưu điểm / Giả thiết A', true) }}
            right={{ title: 'Phương án B', content: slotBox('right', 'Ưu điểm / Giả thiết B') }}
            verdict={slotBox('verdict', 'Nên chọn phương án nào')}
          />
        ) : (
          <SlideLayoutShell
            padding={24}
            gap={16}
            className="rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50/60"
            header={<span className="text-lg font-bold text-zinc-900">header · Phần đầu slide</span>}
            footer={<div className="border-t border-dashed border-zinc-300 pt-2 text-[11px] font-mono text-zinc-500">footer · Nguồn / Số trang</div>}
          >
            {slotBox('children', 'Nội dung chính của slide', true)}
          </SlideLayoutShell>
        )}
      </div>
    </SlideThemeProvider>
  );
}
