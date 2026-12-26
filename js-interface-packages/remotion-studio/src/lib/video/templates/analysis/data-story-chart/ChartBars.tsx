import React from 'react';
import type {ChartData} from '@webdocs/domain-visuals/contracts';
import type {VideoTheme} from '@lib/core';

export interface ChartBarsProps {
  data: ChartData;
  theme: VideoTheme;
  /** Cỡ chữ nhãn tính bằng px thật của khung. */
  fontSize: number;
  height: number;
  /** Phần cột đã mọc, từ 0 đến 1. */
  progress: number;
}

const format = (value: number) => value.toLocaleString('vi-VN', {maximumFractionDigits: 1});

/**
 * Cột nhóm cho `ChartData`: nhiều chuỗi trên cùng một thang và một vạch mốc. Hình chuyên ngành
 * `BarChart` chỉ nhận một chuỗi nên không dùng được cho kiểu dữ liệu này.
 */
export const ChartBars: React.FC<ChartBarsProps> = ({data, theme, fontSize, height, progress}) => {
  const {colors} = theme;
  const palette = data.series.length > 1 ? colors.series : [colors.accent];
  const values = data.series.flatMap((series) => [...series.values]);
  const low = Math.min(0, ...values, data.baseline?.value ?? 0);
  const high = Math.max(0, ...values, data.baseline?.value ?? 0);
  const span = high - low || 1;
  const headroom = fontSize * 1.8;
  const plot = height - headroom * (low < 0 ? 2 : 1);
  const toY = (value: number) => headroom + ((high - value) / span) * plot;
  const rule = Math.max(2, theme.stroke.axis);
  const label: React.CSSProperties = {fontSize, lineHeight: 1.3, fontVariantNumeric: 'tabular-nums'};
  // Nhiều chuỗi thì cột hẹp: số trên cột nhỏ hơn một bậc để không chạm nhau.
  const valueSize = Math.round(fontSize * (data.series.length > 1 ? 0.85 : 1.1));
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: fontSize * 0.6, minWidth: 0}}>
      {data.title || data.unit ? (
        <div style={{...label, color: colors.textSecondary}}>
          {[data.title, data.unit ? `(${data.unit})` : ''].filter(Boolean).join(' ')}
        </div>
      ) : null}
      {data.series.length > 1 ? (
        <div style={{...label, display: 'flex', flexWrap: 'wrap', gap: `0 ${fontSize * 1.6}px`}}>
          {data.series.map((series, index) => (
            <span key={series.label} style={{display: 'inline-flex', alignItems: 'center', gap: fontSize * 0.4}}>
              <span style={{width: fontSize * 0.8, height: fontSize * 0.8, background: palette[index % palette.length]}} />
              {series.label}
            </span>
          ))}
        </div>
      ) : null}
      <div style={{position: 'relative', height, display: 'flex'}}>
        {data.categories.map((category, at) => (
          <div key={category} style={{flex: '1 1 0%', display: 'flex', justifyContent: 'center', gap: '2%'}}>
            {data.series.map((series, index) => {
              const value = (series.values[at] ?? 0) * progress;
              const top = toY(Math.max(value, 0));
              const size = Math.abs(toY(value) - toY(0));
              return (
                <div key={index} style={{position: 'relative', width: `${Math.min(46, 80 / data.series.length)}%`, maxWidth: fontSize * 5}}>
                  <div style={{position: 'absolute', left: 0, right: 0, top, height: size, background: palette[index % palette.length], borderRadius: theme.radius.sm}} />
                  <div
                    style={{
                      position: 'absolute',
                      left: '-50%',
                      right: '-50%',
                      top: value < 0 ? top + size : top - valueSize * 1.4,
                      textAlign: 'center',
                      whiteSpace: 'nowrap',
                      fontSize: valueSize,
                      fontWeight: 600,
                      lineHeight: 1.3,
                      fontVariantNumeric: 'tabular-nums',
                      textShadow: `0 0 4px ${colors.background}, 0 0 8px ${colors.background}`,
                      opacity: progress,
                    }}
                  >
                    {format(series.values[at] ?? 0)}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, top: toY(0), height: rule, background: colors.axis}} />
        {data.baseline ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: toY(data.baseline.value), borderTop: `${rule}px dashed ${colors.textSecondary}`}} />
        ) : null}
      </div>
      <div style={{display: 'flex'}}>
        {data.categories.map((category) => (
          <div key={category} style={{...label, flex: '1 1 0%', textAlign: 'center', color: colors.textSecondary}}>
            {category}
          </div>
        ))}
      </div>
      {data.baseline?.label ? (
        <div style={{...label, color: colors.textSecondary}}>
          – – {data.baseline.label}: {format(data.baseline.value)} {data.unit}
        </div>
      ) : null}
    </div>
  );
};
