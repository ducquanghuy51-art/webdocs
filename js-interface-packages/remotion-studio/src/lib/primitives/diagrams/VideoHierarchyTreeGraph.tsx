import React from 'react';
import type {CorePrimitiveProps, TreeItem} from '@webdocs/domain-visuals/contracts';
import {BlockFigure, revealStyle, useBlockProgress, useBlockType} from '../typography/blockFrame';
import {Badge, ItemText, useCardStyle, useItemProgress, type ItemTiming} from './shared';

export type VideoHierarchyTreeGraphProps = CorePrimitiveProps<'video', 'HierarchyTreeGraph'>;

/**
 * Cây từ gốc xuống: các nhánh cấp một đứng cạnh nhau (khung dọc thì xếp chồng), mọi cấp sâu hơn
 * thụt vào dưới nút cha. Mỗi cấp vào sau cấp trên.
 */
export const VideoHierarchyTreeGraph: React.FC<VideoHierarchyTreeGraphProps> = ({
  root,
  title,
  caption,
  delayFrames = 0,
  staggerFrames = 8,
  durationFrames = 18,
  animate = true,
  className,
  style,
}) => {
  const {theme, space, portrait} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const timing = {delayFrames, staggerFrames, durationFrames, animate};
  const children = root.children ?? [];
  const rule = `${theme.stroke.axis}px solid ${theme.colors.border}`;
  const gap = space(16);
  const stem = space(24);

  return (
    <BlockFigure title={title} caption={caption} progress={progress} className={className} style={style}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: portrait ? 'stretch' : 'center'}}>
        <NodeCard node={root} level={0} timing={timing} />
        {children.length === 0 ? null : portrait ? (
          <Branches nodes={children} level={1} timing={timing} />
        ) : (
          <>
            <span aria-hidden="true" style={{height: stem, borderLeft: rule}} />
            <ul style={{listStyle: 'none', margin: 0, padding: 0, display: 'flex', width: '100%', gap}}>
              {children.map((child, index) => (
                <li key={child.id} style={{flex: '1 1 0%', minWidth: 0, position: 'relative', paddingTop: stem}}>
                  {/* Nửa trái và nửa phải của thanh ngang nối các nhánh. */}
                  {index > 0 ? (
                    <span aria-hidden="true" style={{position: 'absolute', top: 0, left: -gap / 2, right: '50%', borderTop: rule}} />
                  ) : null}
                  {index < children.length - 1 ? (
                    <span aria-hidden="true" style={{position: 'absolute', top: 0, left: '50%', right: -gap / 2, borderTop: rule}} />
                  ) : null}
                  <span aria-hidden="true" style={{position: 'absolute', top: 0, left: '50%', height: stem, borderLeft: rule}} />
                  <NodeCard node={child} level={1} index={index} timing={timing} />
                  {child.children?.length ? <Branches nodes={child.children} level={2} timing={timing} /> : null}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </BlockFigure>
  );
};

const Branches: React.FC<{nodes: readonly TreeItem[]; level: number; timing: ItemTiming}> = ({
  nodes,
  level,
  timing,
}) => {
  const {theme, space} = useBlockType();
  return (
    <ul
      style={{
        listStyle: 'none',
        margin: 0,
        marginLeft: space(12),
        padding: `${space(12)}px 0 0 ${space(16)}px`,
        borderLeft: `${theme.stroke.axis}px solid ${theme.colors.border}`,
        display: 'flex',
        flexDirection: 'column',
        gap: space(12),
      }}
    >
      {nodes.map((node, index) => (
        <li key={node.id}>
          <NodeCard node={node} level={level} index={index} timing={timing} />
          {node.children?.length ? <Branches nodes={node.children} level={level + 1} timing={timing} /> : null}
        </li>
      ))}
    </ul>
  );
};

const NodeCard: React.FC<{node: TreeItem; level: number; index?: number; timing: ItemTiming}> = ({
  node,
  level,
  index = 0,
  timing,
}) => {
  const {theme, type, space} = useBlockType();
  const card = useCardStyle();
  const progress = useItemProgress(timing, level);
  const series = theme.colors.series[index % theme.colors.series.length] ?? theme.colors.accent;
  const edge = level === 0 ? theme.colors.accent : level === 1 ? series : theme.colors.border;

  return (
    <div
      data-emphasis={node.emphasis || undefined}
      style={{
        ...card(node.emphasis, edge),
        padding: `${space(8)}px ${space(16)}px`,
        fontSize: type.body,
        ...revealStyle(progress),
      }}
    >
      {node.badge ? <Badge text={node.badge} color={edge} /> : null}
      <ItemText title={node.title} detail={node.detail} align={level === 0 ? 'center' : 'left'} compact={level > 1} />
    </div>
  );
};
