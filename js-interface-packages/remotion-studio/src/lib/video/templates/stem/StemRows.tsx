import React from 'react';
import {risingStyle, TemplateText} from '../shared';
import {isSquarish, ROWS_START, type StemPartsProps} from './stemParts';

export interface StemRow {
  readonly label?: string;
  readonly value: string;
}

/** Danh sách nhãn và giá trị, hiện lần lượt, ngăn nhau bằng vạch mảnh. */
export type StemRowsProps = StemPartsProps & {
  rows: readonly StemRow[];
  stagger: number;
  hidden?: number;
};

/** Dòng có công thức dài hơn mức này không vừa nửa khung: công thức không ngắt dòng được, sẽ tràn hoặc đè cột bên. */
const HALF_WIDTH_CHARS = 24;

export const StemRows: React.FC<StemRowsProps> = ({scene, rows, stagger, hidden = 0}) => {
  const {theme, space, progress} = scene;
  if (rows.length === 0) return null;
  return (
    <ul
      style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'grid',
        gap: `${space(12)}px ${space(32)}px`,
        // Khung vuông xếp hai cột để đỡ tốn chiều cao.
        gridTemplateColumns:
          isSquarish(scene) && rows.length > 2 ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
        alignContent: 'start',
      }}
    >
      {rows.map((row, index) => (
        <li
          key={index}
          style={{
            // Công thức dài chiếm trọn hàng; câu chữ thường thì tự xuống dòng trong cột.
            gridColumn: row.value.includes('$') && row.value.length > HALF_WIDTH_CHARS ? '1 / -1' : undefined,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            columnGap: space(24),
            paddingBottom: space(12),
            borderBottom: `${Math.max(1, theme.stroke.axis)}px solid ${theme.colors.border}`,
            ...risingStyle(progress(ROWS_START + index * stagger, 16), space(12)),
          }}
        >
          {row.label ? (
            <span style={{color: theme.colors.textSecondary}}>
              <TemplateText>{row.label}</TemplateText>
            </span>
          ) : null}
          <span style={{fontWeight: row.label ? 600 : 400, fontVariantNumeric: 'tabular-nums', textWrap: 'pretty'}}>
            <TemplateText>{row.value}</TemplateText>
          </span>
        </li>
      ))}
      {hidden > 0 ? (
        <li style={{fontSize: scene.type.label, color: theme.colors.textSecondary}}>+{hidden}</li>
      ) : null}
    </ul>
  );
};
