import { useCallback, useRef, useState, type FC } from 'react';
import { checkDomainVisualData, type DomainVisualProfile } from './contracts/domain-visual.js';
import { FigureErrorBoundary } from './figure-error-boundary.js';
import { FigureNotice } from './figure-notice.js';
import { FrameFitContext } from './svg-frame.js';
import { clampProgress, resolveVisualTheme, type DomainVisualBaseProps, type ResolvedTheme } from './theme.js';

/** Thuộc tính khung mà hàm vẽ nhận được: theme đã chọn xong, tiến trình đã nằm trong 0..1. */
export interface DomainVisualDrawProps
  extends Omit<DomainVisualBaseProps, 'theme' | 'edition' | 'medium' | 'progress'> {
  readonly theme: ResolvedTheme;
  readonly progress: number;
  /** Mô tả trợ năng sinh từ dữ liệu; đưa vào `ariaLabel` của `SvgFrame`. */
  readonly description: string;
}

/** Chỗ chứa từ mức này trở xuống là khổ điện thoại: hình vẽ lại theo bề rộng thật để chữ không bị thu nhỏ. */
const NARROW_ROOM = 480;

/** Bề rộng viewBox cần vẽ lại cho chỗ hẹp; `undefined` là giữ nguyên bố cục gốc. */
function useNarrowWidth(enabled: boolean) {
  const [narrow, setNarrow] = useState<number>();
  const natural = useRef(0);
  const narrowRef = useRef<number>(undefined);
  const report = useCallback((room: number, drawn: number) => {
    if (drawn !== narrowRef.current) natural.current = drawn;
    narrowRef.current = room <= NARROW_ROOM && room < natural.current ? room : undefined;
    setNarrow(narrowRef.current);
  }, []);
  return { narrow: enabled ? narrow : undefined, report: enabled ? report : null };
}

/**
 * Tạo component của một hình từ hồ sơ và hàm vẽ. Dữ liệu được kiểm trước khi vẽ; dữ liệu sai thì
 * hiện thông báo nêu đúng trường. Hàm vẽ chỉ nhận dữ liệu đã hợp lệ.
 */
export function defineDomainVisualView<TData extends object>(
  profile: Pick<DomainVisualProfile<TData>, 'identity' | 'validate' | 'rules' | 'describe'>,
  Draw: FC<TData & DomainVisualDrawProps>,
): FC<TData & DomainVisualBaseProps> {
  const { id, nameVi } = profile.identity;
  const View: FC<TData & DomainVisualBaseProps> = ({
    theme: themeId,
    edition,
    medium,
    progress,
    width,
    height,
    title,
    className,
    idPrefix,
    latexMode,
    ...input
  }) => {
    const theme = resolveVisualTheme({ theme: themeId, edition, medium });
    // Slide và video có khung thiết kế cố định, không bố cục lại.
    const { narrow, report } = useNarrowWidth(theme.medium === 'book');
    const notice = { theme, figureName: nameVi, width, className };
    const check = checkDomainVisualData(profile, input);
    if (!check.ok) return <FigureNotice {...notice} issues={check.issues} />;
    return (
      <FigureErrorBoundary {...notice}>
        <FrameFitContext.Provider value={report}>
        <Draw
          {...check.data}
          theme={theme}
          progress={clampProgress(progress)}
          width={narrow ?? width}
          height={height}
          title={title}
          className={className}
          idPrefix={idPrefix}
          latexMode={latexMode}
          description={profile.describe(check.data)}
        />
        </FrameFitContext.Provider>
      </FigureErrorBoundary>
    );
  };
  View.displayName = id;
  return View;
}
