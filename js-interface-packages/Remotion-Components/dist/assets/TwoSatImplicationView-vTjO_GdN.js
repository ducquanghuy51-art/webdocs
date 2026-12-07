var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {type MotionTimingProps, useSafeFrame, useVideoTheme} from '@lib/core';
import {
  GraphCanvas,
  GraphEdge,
  GraphNode,
  type GraphNodeData,
} from './GraphCanvas';

export interface TwoSatClauseEdge {
  from: string;
  to: string;
  id?: string;
}

export interface TwoSatImplicationViewProps extends MotionTimingProps {
  /** Base variable names (e.g. \`['x_1', 'x_2', 'x_3']\`). */
  variables: string[];
  /** Directed implication edges (e.g. \`{ from: 'x_1', to: '!x_2' }\`). */
  edges: TwoSatClauseEdge[];
  /** Optional truth assignment per base variable (\`true\` / \`false\`). */
  assignment?: Record<string, boolean>;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const TwoSatImplicationView: React.FC<TwoSatImplicationViewProps> = ({
  variables,
  edges,
  assignment,
  width = 880,
  height = 520,
  delayFrames = 0,
  durationFrames = 30,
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

  const nodes = useMemo<GraphNodeData[]>(() => {
    const n = Math.max(1, variables.length);
    const out: GraphNodeData[] = [];
    variables.forEach((v, idx) => {
      const x = (idx - (n - 1) / 2) * 2.2;
      const val = assignment?.[v];
      const posState =
        val === undefined ? 'default' : val ? 'visited' : 'dimmed';
      const negState =
        val === undefined ? 'default' : !val ? 'visited' : 'dimmed';

      out.push({
        id: v,
        label: v,
        x,
        y: 1.2,
        state: posState,
        badge: val === undefined ? undefined : val ? 'T' : 'F',
        color:
          val === undefined
            ? theme.colors.accent
            : val
              ? theme.colors.success
              : theme.colors.textMuted,
      });
      out.push({
        id: \`!\${v}\`,
        label: \`\\\\neg \${v}\`,
        x,
        y: -1.2,
        state: negState,
        badge: val === undefined ? undefined : !val ? 'T' : 'F',
        color:
          val === undefined
            ? theme.colors.warning
            : !val
              ? theme.colors.success
              : theme.colors.textMuted,
      });
    });
    return out;
  }, [variables, assignment, theme]);

  return (
    <div style={{opacity: progress, ...style}}>
      <GraphCanvas nodes={nodes} width={width} height={height}>
        {edges.map((edge, idx) => (
          <GraphEdge
            key={\`\${edge.from}-\${edge.to}-\${idx}\`}
            from={edge.from}
            to={edge.to}
            directed
            curveOffset={edge.from.replace('!', '') === edge.to.replace('!', '') ? 18 : 10}
          />
        ))}
        {nodes.map((node) => (
          <GraphNode
            key={node.id}
            id={node.id}
            x={node.x}
            y={node.y}
            label={node.label}
            badge={node.badge}
            color={node.color}
            state={node.state}
          />
        ))}
      </GraphCanvas>
    </div>
  );
};
`;export{e as default};