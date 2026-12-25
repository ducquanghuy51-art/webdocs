import type { FC } from 'react';
import { checkDomainVisualData, type DomainVisualProfile } from './contracts/domain-visual.js';
import { FigureErrorBoundary } from './figure-error-boundary.js';
import { FigureNotice } from './figure-notice.js';
import { clampProgress, resolveVisualTheme, type DomainVisualBaseProps, type ResolvedTheme } from './theme.js';

/** Thuộc tính khung mà hàm vẽ nhận được: theme đã chọn xong, tiến trình đã nằm trong 0..1. */
export interface DomainVisualDrawProps
  extends Omit<DomainVisualBaseProps, 'theme' | 'edition' | 'medium' | 'progress'> {
  readonly theme: ResolvedTheme;
  readonly progress: number;
  /** Mô tả trợ năng sinh từ dữ liệu; đưa vào `ariaLabel` của `SvgFrame`. */
  readonly description: string;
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
    const notice = { theme, figureName: nameVi, width, className };
    const check = checkDomainVisualData(profile, input);
    if (!check.ok) return <FigureNotice {...notice} issues={check.issues} />;
    return (
      <FigureErrorBoundary {...notice}>
        <Draw
          {...check.data}
          theme={theme}
          progress={clampProgress(progress)}
          width={width}
          height={height}
          title={title}
          className={className}
          idPrefix={idPrefix}
          latexMode={latexMode}
          description={profile.describe(check.data)}
        />
      </FigureErrorBoundary>
    );
  };
  View.displayName = id;
  return View;
}
