var e=`import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface GridTilePlacement {
  id: string;
  cells: Array<[number, number]>;
  color?: string;
}

export interface GridTilingBoardProps extends MotionTimingProps {
  rows: number;
  cols: number;
  /** Blocked/removed cells \`[row, col]\` (\`0\`-based). */
  blockedCells?: Array<[number, number]>;
  /** Sequential tile placements (domino / tromino / polyomino). */
  tiles: GridTilePlacement[];
  cellSize?: number;
  style?: React.CSSProperties;
}

export const GridTilingBoard: React.FC<GridTilingBoardProps> = ({
  rows,
  cols,
  blockedCells = [],
  tiles,
  cellSize = 68,
  delayFrames = 0,
  durationFrames = 45,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const pad = 20;
  const width = cols * cellSize + pad * 2;
  const height = rows * cellSize + pad * 2;

  const visibleTiles =
    progress <= 0.002
      ? 0
      : Math.min(tiles.length, Math.ceil(tiles.length * progress));

  const blockedSet = new Set(blockedCells.map(([r, c]) => \`\${r},\${c}\`));

  return (
    <svg
      viewBox={\`0 0 \${width} \${height}\`}
      width={width}
      height={height}
      role="img"
      aria-label="Grid tiling board"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        ...style,
      }}
    >
      {/* Base grid cells */}
      {Array.from({length: rows}, (_, r) =>
        Array.from({length: cols}, (_, c) => {
          const isBlocked = blockedSet.has(\`\${r},\${c}\`);
          return (
            <rect
              key={\`cell-\${r}-\${c}\`}
              x={pad + c * cellSize}
              y={pad + r * cellSize}
              width={cellSize}
              height={cellSize}
              fill={
                isBlocked
                  ? toRgba(theme.colors.danger, 0.25)
                  : toRgba(theme.colors.surfaceElevated, 0.75)
              }
              stroke={theme.colors.border}
              strokeWidth={1.5}
            />
          );
        }),
      )}

      {/* Animated tiles */}
      {tiles.slice(0, visibleTiles).map((tile, idx) => {
        const tone =
          tile.color ??
          theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length];
        return (
          <g key={tile.id}>
            {tile.cells.map(([r, c]) => (
              <rect
                key={\`\${tile.id}-\${r}-\${c}\`}
                x={pad + c * cellSize + 4}
                y={pad + r * cellSize + 4}
                width={Math.max(4, cellSize - 8)}
                height={Math.max(4, cellSize - 8)}
                rx={8}
                fill={toRgba(tone, 0.38)}
                stroke={tone}
                strokeWidth={2.4}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
};
`;export{e as default};