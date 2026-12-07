var e=`import React, {useMemo} from 'react';\r
import {interpolate} from 'remotion';\r
import {SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';\r
\r
export interface ProbabilityNode {\r
  id: string;\r
  label: string;\r
  edgeLabel?: string;\r
  terminalLabel?: string;\r
  highlight?: boolean;\r
  color?: string;\r
  children?: ProbabilityNode[];\r
}\r
\r
export interface ProbabilityTreeProps {\r
  rootLabel?: string;\r
  branches: ProbabilityNode[];\r
  orientation?: 'horizontal' | 'vertical';\r
  width?: number;\r
  height?: number;\r
  delayFrames?: number;\r
  /** Stagger interval between tree depth levels in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  levelStaggerFrames?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
interface PositionedNode {\r
  id: string;\r
  label: string;\r
  edgeLabel?: string;\r
  terminalLabel?: string;\r
  highlight: boolean;\r
  color?: string;\r
  depth: number;\r
  x: number;\r
  y: number;\r
  parentId?: string;\r
  parentX?: number;\r
  parentY?: number;\r
}\r
\r
const countLeaves = (node: ProbabilityNode): number => {\r
  if (!node.children || node.children.length === 0) {\r
    return 1;\r
  }\r
  return node.children.reduce((acc, child) => acc + countLeaves(child), 0);\r
};\r
\r
const getMaxDepth = (nodes: ProbabilityNode[], currentDepth = 1): number => {\r
  let maxD = currentDepth;\r
  for (const n of nodes) {\r
    if (n.children && n.children.length > 0) {\r
      maxD = Math.max(maxD, getMaxDepth(n.children, currentDepth + 1));\r
    }\r
  }\r
  return maxD;\r
};\r
\r
const hasAnyTerminalLabel = (nodes: ProbabilityNode[]): boolean => {\r
  for (const n of nodes) {\r
    if (n.terminalLabel) return true;\r
    if (n.children && hasAnyTerminalLabel(n.children)) return true;\r
  }\r
  return false;\r
};\r
\r
export const ProbabilityTree: React.FC<ProbabilityTreeProps> = ({\r
  rootLabel = '\\\\Omega',\r
  branches,\r
  orientation = 'horizontal',\r
  width = 1120,\r
  height = 640,\r
  delayFrames = 0,\r
  staggerFrames,\r
  levelStaggerFrames = 20,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const resolvedStagger = staggerFrames ?? levelStaggerFrames;\r
\r
  const {nodes, edges} = useMemo(() => {\r
    const virtualRoot: ProbabilityNode = {\r
      id: '__root__',\r
      label: rootLabel,\r
      children: branches,\r
    };\r
\r
    const totalLeaves = Math.max(1, countLeaves(virtualRoot));\r
    const maxDepth = Math.max(1, getMaxDepth(branches, 1));\r
    const hasTerminals = hasAnyTerminalLabel(branches);\r
\r
    const padXStart = orientation === 'horizontal' ? 76 : 64;\r
    const padXEnd = orientation === 'horizontal' ? (hasTerminals ? 260 : 88) : 64;\r
    const padYStart = orientation === 'horizontal' ? 56 : 64;\r
    const padYEnd = orientation === 'horizontal' ? 56 : hasTerminals ? 110 : 64;\r
\r
    const spanMain =\r
      orientation === 'horizontal'\r
        ? Math.max(120, width - padXStart - padXEnd)\r
        : Math.max(120, height - padYStart - padYEnd);\r
    const spanCross =\r
      orientation === 'horizontal'\r
        ? Math.max(120, height - padYStart - padYEnd)\r
        : Math.max(120, width - padXStart - padXEnd);\r
\r
    const positioned: PositionedNode[] = [];\r
    let leafCursor = 0;\r
\r
    const placeNode = (\r
      node: ProbabilityNode,\r
      depth: number,\r
      parentCoord?: {id: string; x: number; y: number}\r
    ): {x: number; y: number} => {\r
      const mainPos = (depth / maxDepth) * spanMain;\r
      let crossPos = 0;\r
\r
      if (!node.children || node.children.length === 0) {\r
        const slot = totalLeaves === 1 ? 0.5 : leafCursor / (totalLeaves - 1);\r
        crossPos = slot * spanCross;\r
        leafCursor++;\r
      } else {\r
        const childCoords = node.children.map((ch) => placeNode(ch, depth + 1));\r
        crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;\r
        if (orientation === 'horizontal') {\r
          crossPos = (childCoords[0].y + childCoords[childCoords.length - 1].y) / 2;\r
        } else {\r
          crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;\r
        }\r
      }\r
\r
      const x = orientation === 'horizontal' ? padXStart + mainPos : padXStart + crossPos;\r
      const y = orientation === 'horizontal' ? padYStart + crossPos : padYStart + mainPos;\r
\r
      // Record node (edges will be wired in second pass or directly via returned coord)\r
      positioned.push({\r
        id: node.id,\r
        label: node.label,\r
        edgeLabel: node.edgeLabel,\r
        terminalLabel: node.terminalLabel,\r
        highlight: Boolean(node.highlight),\r
        color: node.color,\r
        depth,\r
        x,\r
        y,\r
        parentId: parentCoord?.id,\r
      });\r
\r
      return {x, y};\r
    };\r
\r
    // Place with two clean steps: compute coords bottom-up then collect parent links\r
    const coordMap = new Map<string, {x: number; y: number}>();\r
    const computeCoords = (node: ProbabilityNode, depth: number): {x: number; y: number} => {\r
      const mainPos = (depth / maxDepth) * spanMain;\r
      let crossPos = 0;\r
\r
      if (!node.children || node.children.length === 0) {\r
        const slot = totalLeaves === 1 ? 0.5 : leafCursor / (totalLeaves - 1);\r
        crossPos = slot * spanCross;\r
        leafCursor++;\r
      } else {\r
        const childCoords = node.children.map((ch) => computeCoords(ch, depth + 1));\r
        if (orientation === 'horizontal') {\r
          crossPos = (childCoords[0].y + childCoords[childCoords.length - 1].y) / 2;\r
        } else {\r
          crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;\r
        }\r
      }\r
\r
      const x = orientation === 'horizontal' ? padXStart + mainPos : padXStart + crossPos;\r
      const y = orientation === 'horizontal' ? padYStart + crossPos : padYStart + mainPos;\r
      coordMap.set(node.id, {x, y});\r
      return {x, y};\r
    };\r
\r
    leafCursor = 0;\r
    positioned.length = 0;\r
    computeCoords(virtualRoot, 0);\r
\r
    const outNodes: PositionedNode[] = [];\r
    const outEdges: PositionedNode[] = [];\r
\r
    const collect = (node: ProbabilityNode, depth: number, parentId?: string) => {\r
      const pt = coordMap.get(node.id)!;\r
      const pPt = parentId ? coordMap.get(parentId) : undefined;\r
      const item: PositionedNode = {\r
        id: node.id,\r
        label: node.label,\r
        edgeLabel: node.edgeLabel,\r
        terminalLabel: node.terminalLabel,\r
        highlight: Boolean(node.highlight),\r
        color: node.color,\r
        depth,\r
        x: pt.x,\r
        y: pt.y,\r
        parentId,\r
        parentX: pPt?.x,\r
        parentY: pPt?.y,\r
      };\r
      outNodes.push(item);\r
      if (parentId) {\r
        outEdges.push(item);\r
      }\r
      if (node.children) {\r
        for (const ch of node.children) {\r
          collect(ch, depth + 1, node.id);\r
        }\r
      }\r
    };\r
\r
    collect(virtualRoot, 0);\r
    // Keep unused placeNode suppressed by calling only collect\r
    void placeNode;\r
\r
    return {nodes: outNodes, edges: outEdges};\r
  }, [rootLabel, branches, orientation, width, height]);\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label="Probability tree"\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {/* Branches */}\r
      {edges.map((edge) => {\r
        if (edge.parentX === undefined || edge.parentY === undefined) {\r
          return null;\r
        }\r
        const levelDelay = delayFrames + (edge.depth - 1) * resolvedStagger;\r
        const p = interpolate(frame - levelDelay, [0, 18], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        if (p <= 0.01) {\r
          return null;\r
        }\r
\r
        const cx = edge.parentX + (edge.x - edge.parentX) * p;\r
        const cy = edge.parentY + (edge.y - edge.parentY) * p;\r
        const strokeColor =\r
          edge.color ?? (edge.highlight ? theme.colors.accent : theme.colors.axis);\r
\r
        const midX = (edge.parentX + edge.x) / 2;\r
        const midY = (edge.parentY + edge.y) / 2;\r
        const dx = edge.x - edge.parentX;\r
        const dy = edge.y - edge.parentY;\r
        const len = Math.hypot(dx, dy) || 1;\r
        // Offset edge label slightly above branch\r
        let nx = -dy / len;\r
        let ny = dx / len;\r
        if (ny > 0) {\r
          nx = -nx;\r
          ny = -ny;\r
        }\r
\r
        return (\r
          <g key={\`edge-\${edge.id}\`}>\r
            <line\r
              x1={edge.parentX}\r
              y1={edge.parentY}\r
              x2={cx}\r
              y2={cy}\r
              stroke={strokeColor}\r
              strokeWidth={edge.highlight ? 4 : 2.5}\r
              strokeLinecap="round"\r
            />\r
            {edge.edgeLabel && (\r
              <SvgLatex\r
                latex={edge.edgeLabel}\r
                x={midX + nx * 18}\r
                y={midY + ny * 18}\r
                fontSize={20}\r
                color={edge.highlight ? theme.colors.accent : theme.colors.textSecondary}\r
                opacity={p}\r
                halo\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Nodes */}\r
      {nodes.map((node) => {\r
        const nodeDelay =\r
          node.depth === 0 ? delayFrames : delayFrames + (node.depth - 1) * resolvedStagger + 8;\r
        const p = interpolate(frame - nodeDelay, [0, 14], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        if (p <= 0.01) {\r
          return null;\r
        }\r
\r
        const accentColor =\r
          node.color ?? (node.highlight ? theme.colors.accent : theme.colors.axis);\r
        const nodeRadius = 24;\r
\r
        return (\r
          <g key={\`node-\${node.id}\`} opacity={p}>\r
            <circle\r
              cx={node.x}\r
              cy={node.y}\r
              r={nodeRadius}\r
              fill={node.highlight ? theme.colors.surfaceElevated : theme.colors.surface}\r
              stroke={accentColor}\r
              strokeWidth={node.highlight ? 3.2 : 2.2}\r
            />\r
            <SvgLatex\r
              latex={node.label}\r
              x={node.x}\r
              y={node.y}\r
              fontSize={21}\r
              color={node.highlight ? theme.colors.accent : theme.colors.textPrimary}\r
              boxWidth={48}\r
              boxHeight={40}\r
            />\r
            {node.terminalLabel && (\r
              <SvgLatex\r
                latex={node.terminalLabel}\r
                x={\r
                  orientation === 'horizontal'\r
                    ? node.x + nodeRadius + 16\r
                    : node.x\r
                }\r
                y={\r
                  orientation === 'horizontal'\r
                    ? node.y\r
                    : node.y + nodeRadius + 26\r
                }\r
                fontSize={21}\r
                color={node.highlight ? theme.colors.accent : theme.colors.textSecondary}\r
                anchor={orientation === 'horizontal' ? 'start' : 'center'}\r
                boxWidth={230}\r
                boxHeight={44}\r
                halo\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};