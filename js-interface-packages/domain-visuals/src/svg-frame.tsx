import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import { estimateTextWidth } from './label-layout.js';
import { normalizeVisualText, type ResolvedTheme } from './theme.js';

export interface SvgFrameProps {
  readonly theme: ResolvedTheme;
  readonly width: number;
  readonly height: number;
  readonly title?: string;
  readonly ariaLabel: string;
  readonly className?: string;
  readonly children: ReactNode;
}

/** Khung hình báo bề rộng chỗ chứa nó và bề rộng viewBox đang vẽ, để hình bố cục lại trên màn hẹp. */
export const FrameFitContext = createContext<((room: number, drawn: number) => void) | null>(null);

// Dựng phía máy chủ không có bố cục để đo.
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const TITLE_X = 20;

/** Thu nhỏ tiêu đề cho vừa khung; tới cỡ sàn mà vẫn dài thì xuống hai dòng, không cắt chữ. */
function fitTitle(title: string, theme: ResolvedTheme, width: number): { size: number; lines: readonly string[] } {
  const room = width - TITLE_X * 2;
  // Phông tiêu đề của Blueprint là phông đều nét, rộng hơn phông thường.
  const widthAt1 = estimateTextWidth(title, 1, theme.fonts.display === theme.fonts.mono);
  const floor = MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel;
  const size = Math.max(floor, Math.min(theme.textSizes.label, Math.floor(room / widthAt1)));
  if (widthAt1 * size <= room) return { size, lines: [title] };
  const words = title.split(' ');
  let cut = 1;
  while (cut < words.length && words.slice(0, cut).join(' ').length < title.length / 2) cut += 1;
  return { size, lines: [words.slice(0, cut).join(' '), words.slice(cut).join(' ')].filter(Boolean) };
}

/** Khung SVG dùng chung: nền, phông, tiêu đề và mô tả trợ năng theo theme. */
export function SvgFrame({ theme, width, height, title, ariaLabel, className, children }: SvgFrameProps) {
  const normalizedTitle = title ? normalizeVisualText(title) : undefined;
  const fitted = normalizedTitle ? fitTitle(normalizedTitle, theme, width) : undefined;

  const svgRef = useRef<SVGSVGElement>(null);
  const report = useContext(FrameFitContext);
  useClientLayoutEffect(() => {
    const holder = svgRef.current?.parentElement;
    if (!report || !holder) return;
    // Số đo theo bố cục, không chịu `transform` của khung thu phóng.
    const measure = () => {
      const style = getComputedStyle(holder);
      const room = holder.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
      if (room > 0) report(Math.floor(room), width);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(holder);
    return () => observer.disconnect();
  }, [report, width]);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={className}
      role="img"
      aria-label={normalizedTitle ?? normalizeVisualText(ariaLabel)}
      data-design-spec="design-001-v2"
      data-theme={theme.id}
      data-edition={theme.edition}
      data-medium={theme.medium}
      style={{
        background: theme.colors.background,
        fontFamily: theme.fonts.body,
        fontVariantNumeric: 'tabular-nums',
        borderRadius: theme.radius.lg,
        display: 'block',
        breakInside: 'avoid',
      }}
    >
      {fitted?.lines.map((line, index) => (
        <text
          key={index}
          x={TITLE_X}
          y={fitted.lines.length === 1 ? 26 : 18 + index * fitted.size * 1.25}
          fill={theme.colors.textPrimary}
          fontFamily={theme.fonts.display}
          fontSize={fitted.size}
          fontWeight={theme.fonts.displayWeight}
          letterSpacing={theme.letterSpacing.heading}
        >
          {line}
        </text>
      ))}
      {children}
    </svg>
  );
}

/** ID dùng trong `<defs>`, không trùng khi nhiều hình cùng nằm trên một trang. */
export function useSvgId(name: string, idPrefix = 'dv'): string {
  return `${idPrefix}-${name}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

/** Đầu mũi tên lấy màu của nét đang gọi nó; đặt trong `<defs>`, gọi bằng `markerEnd={`url(#${id})`}`. */
export function ArrowMarker({ id, size = 6 }: { readonly id: string; readonly size?: number }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth={size} markerHeight={size} orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
    </marker>
  );
}

export function fmtNum(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return '—';
  const r = Number(v.toFixed(digits));
  return String(r);
}

/** Vạch chia tròn số (bước 1, 2 hoặc 5 nhân lũy thừa của 10) nằm trong đoạn `[min, max]`. */
export function niceTicks(min: number, max: number, target = 5): readonly number[] {
  if (!(max > min) || !Number.isFinite(max - min)) return [min];
  const rough = (max - min) / Math.max(1, target);
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((factor) => factor * power).find((candidate) => candidate >= rough * 0.999)!;
  const first = Math.ceil(min / step - 1e-9);
  const last = Math.floor(max / step + 1e-9);
  const digits = Math.max(0, -Math.floor(Math.log10(step)));
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toFixed(digits)) + 0);
}
