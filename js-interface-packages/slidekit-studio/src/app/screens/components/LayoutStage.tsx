import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import {
  ComparisonSlideLayout,
  FocusSlideLayout,
  GridSlideLayout,
  SlideLayoutShell,
  SplitSlideLayout,
} from '../../../lib/layouts';
import { SlideThemeProvider } from '../../../lib/slide/themes';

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
            ratio="60-40"
            gap={16}
            left={slotBox('left (60%)', 'Hình minh họa / Biểu đồ / Code', true)}
            right={slotBox('right (40%)', 'Nội dung thuyết trình / Giải thích')}
          />
        ) : itemId === 'GridSlideLayout' ? (
          <GridSlideLayout columns={3} gap={14}>
            {slotBox('Ô 1', 'Khái niệm chính', true)}
            {slotBox('Ô 2', 'Công thức / Dẫn chứng')}
            {slotBox('Ô 3', 'Ứng dụng thực tế')}
            {slotBox('Ô 4', 'Lưu ý quan trọng')}
            {slotBox('Ô 5', 'Ví dụ minh họa')}
            {slotBox('Ô 6', 'Tổng kết')}
          </GridSlideLayout>
        ) : itemId === 'FocusSlideLayout' ? (
          <FocusSlideLayout
            ratio="70-30"
            gap={16}
            primary={slotBox('primary (70%)', 'Nội dung trọng tâm / Định lý / Biểu đồ lớn', true)}
            secondary={slotBox('secondary (30%)', 'Ghi chú lề (Marginalia)')}
          />
        ) : itemId === 'ComparisonSlideLayout' ? (
          <ComparisonSlideLayout
            gap={16}
            columns={[
              { key: 'a', title: 'Phương án A', content: slotBox('Cột A', 'Ưu điểm / Giả thiết A', true) },
              { key: 'b', title: 'Phương án B', content: slotBox('Cột B', 'Ưu điểm / Giả thiết B') },
            ]}
          />
        ) : (
          <SlideLayoutShell
            padding={24}
            gap={14}
            className="rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50/60"
            kicker={<span className="font-mono text-[11px] uppercase tracking-wider text-blue-600">kicker · Chương 01</span>}
            title={<span className="text-lg font-bold text-zinc-900">title · Tiêu đề Slide chuẩn 16:9</span>}
            subtitle={<span className="text-xs text-zinc-500">subtitle · Vỏ khung chuẩn dùng chung cho 28 Slide*Template</span>}
            footer={<div className="border-t border-dashed border-zinc-300 pt-2 text-[11px] font-mono text-zinc-500">footer · Nguồn / Số trang / Tiến trình</div>}
          >
            {slotBox('children', 'Nội dung chính của Slide (Split / Grid / Focus / Domain)', true)}
          </SlideLayoutShell>
        )}
      </div>
    </SlideThemeProvider>
  );
}
