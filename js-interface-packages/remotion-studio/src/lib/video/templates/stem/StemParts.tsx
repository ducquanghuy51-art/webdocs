import React, {useLayoutEffect, useRef, useState} from 'react';
import {HEADER_FRAMES, risingStyle, TemplateText, type TemplateScene} from '../shared';
import {FocusInsetFrame} from '../../../layouts/focus/FocusInsetFrame';

/** Nhịp chung: công thức và hình dựng trước, các dòng chữ theo sau. */
export const FIGURE_START = HEADER_FRAMES + 8;
export const FIGURE_FRAMES = 60;
export const ROWS_START = FIGURE_START + 36;

export const stemEnterFrames = (rows: number, stagger: number) =>
  Math.max(FIGURE_START + FIGURE_FRAMES, ROWS_START + rows * stagger + 20);

export const isWide = ({stage}: TemplateScene) => stage.width / stage.height >= 1.4;

/** Thuộc tính chung của các khối trong nhóm. */
export interface StemPartsProps {
  scene: TemplateScene;
}

/** Khung vuông và 4:5: thiếu chiều cao hơn cả khung ngang lẫn khung dọc. */
export const isSquarish = ({stage}: TemplateScene) =>
  stage.width / stage.height < 1.4 && stage.width / stage.height > 0.7;

/**
 * Hình chuyên ngành vẽ chữ theo cỡ của tài liệu; trên video hình được dựng ở khung nhỏ rồi phóng
 * đều để chữ trong hình đạt cỡ nhãn của cảnh.
 */
export const StemFigure: React.FC<StemPartsProps & {
  /** Chiều cao mong muốn theo pixel của cảnh. */
  height: number;
  /** Phóng thêm cho hình thưa hoặc nhiều chỉ số nhỏ. */
  magnify?: number;
  /** Khung nhỏ nhất (theo cỡ tài liệu) để hình còn vẽ đúng. */
  minSize?: readonly [number, number];
  children: (width: number, height: number) => React.ReactNode;
}> = ({scene, height, magnify = 1, minSize = [0, 0], children}) => {
  const host = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  // Khung dọc có vùng an toàn lớn nên chiều cao còn lại cho hình ít hơn khung cho thấy.
  const isTall = scene.stage.width / scene.stage.height <= 0.7;
  const target = height * (isSquarish(scene) ? 0.66 : isTall ? 0.65 : 1);
  const [size, setSize] = useState({width: scene.stage.width / 2, height: target});
  const desired = Math.max(1, (scene.type.label / scene.theme.textSizes.figureLabel) * 1.05) * magnify;
  // Khung hẹp thì phóng ít lại, nhưng không để chữ trong hình xuống dưới sàn đọc được.
  const zoom = Math.max(
    1.3,
    Math.min(desired, size.width / (minSize[0] || 1), target / (minSize[1] || 1)),
  );
  useLayoutEffect(() => {
    if (!host.current || !inner.current) return;
    const width = host.current.clientWidth || size.width;
    const natural = (inner.current.offsetHeight || target / zoom) * zoom;
    if (Math.abs(width - size.width) > 1 || Math.abs(natural - size.height) > 1) {
      setSize({width, height: natural});
    }
  });
  return (
    <div ref={host} data-part="stem-figure" style={{width: '100%', minWidth: 0, height: size.height}}>
      <div
        ref={inner}
        style={{
          width: size.width / zoom,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${zoom})`,
          transformOrigin: '0 0',
        }}
      >
        {children(Math.floor(size.width / zoom), Math.floor(Math.max(minSize[1], target / zoom)))}
      </div>
    </div>
  );
};

export interface StemRow {
  readonly label?: string;
  readonly value: string;
}

/** Danh sách nhãn và giá trị, hiện lần lượt, ngăn nhau bằng vạch mảnh. */
export const StemRows: React.FC<StemPartsProps & {
  rows: readonly StemRow[];
  stagger: number;
  hidden?: number;
}> = ({scene, rows, stagger, hidden = 0}) => {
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

/** Khung ngang: hình lớn bên trái, chữ bên phải. Khung hẹp: hình trên, chữ dưới. */
export const StemSplit: React.FC<StemPartsProps & {
  figure: React.ReactNode;
  aside: React.ReactNode;
  ratio?: number;
}> = ({scene, figure, aside, ratio = 0.38}) => {
  if (!figure || !aside) return <>{figure || aside}</>;
  if (!isWide(scene)) {
    return (
      <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: scene.space(32)}}>
        {figure}
        {aside}
      </div>
    );
  }
  const {delayFrames, durationFrames} = scene.timing(ROWS_START, 12);
  return (
    <FocusInsetFrame
      focus={figure}
      aside={aside}
      ratio={ratio}
      gap={32}
      delayFrames={delayFrames - 8}
      durationFrames={durationFrames}
    />
  );
};
