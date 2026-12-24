/** Layer builder for graph entities: vertices keep their positions or sit on a circle. */
import type { BaseEntity, Bounds, CoreEntityKind, GraphEntity, Layer, Point2D, ScenePrimitive, ThemeSpec } from '../types/index.js';
import { FastGraphError, FASTGRAPH_ERROR_CODES } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';

type Entity = BaseEntity<CoreEntityKind>;

const VERTEX_RADIUS = 12;

function asGraph(entity: Entity): GraphEntity {
  const graph = entity as GraphEntity;
  if (entity.kind !== 'graph' || !Array.isArray(graph.vertices) || !Array.isArray(graph.edges)) {
    throw new FastGraphError(
      FASTGRAPH_ERROR_CODES.WRONG_KIND,
      'buildScene',
      `Cannot draw entity of kind "${String(entity.kind)}".`,
    );
  }
  return graph;
}

function layout(graph: GraphEntity, offset: number): Record<string, Point2D> {
  const places: Record<string, Point2D> = {};
  graph.vertices.forEach((vertex, i) => {
    const angle = Math.PI / 2 - (2 * Math.PI * i) / graph.vertices.length;
    const [x, y] = graph.positions?.[vertex] ?? [Math.cos(angle), Math.sin(angle)];
    places[vertex] = [x + offset, y];
  });
  return places;
}

/** Place several graphs side by side. */
function layouts(entities: readonly Entity[]): Record<string, Point2D>[] {
  let right: number | undefined;
  return entities.map((entity) => {
    const graph = asGraph(entity);
    const own = layout(graph, 0);
    const xs = Object.values(own).map(([x]) => x);
    if (xs.length === 0) return own;
    const offset = right === undefined ? 0 : right + 1 - Math.min(...xs);
    right = Math.max(...xs) + offset;
    return layout(graph, offset);
  });
}

export function entityBounds(entities: readonly Entity[]): Bounds {
  const points = layouts(entities).flatMap((places) => Object.values(places));
  if (points.length === 0) return { x: [-1, 1], y: [-1, 1] };
  const range = (values: number[]): [number, number] => {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const pad = (max - min || 2) * 0.2;
    return [min - pad, max + pad];
  };
  return { x: range(points.map(([x]) => x)), y: range(points.map(([, y]) => y)) };
}

/** Edges, arrow heads, weights, vertices and labels for every graph. */
export function entityLayers(
  entities: readonly Entity[],
  bounds: Bounds,
  theme: ThemeSpec,
  size: { readonly width: number; readonly height: number },
): Layer[] {
  // Arrow heads and self loops are sized in pixels, then mapped back to data units.
  const ux = (bounds.x[1] - bounds.x[0]) / size.width;
  const uy = (bounds.y[1] - bounds.y[0]) / size.height;
  const places = layouts(entities);
  return entities.map((entity, index) => {
    const graph = asGraph(entity);
    const at = places[index]!;
    const primitives: ScenePrimitive[] = [];
    for (const edge of graph.edges) {
      const from = at[edge.from];
      const to = at[edge.to];
      if (!from || !to) continue;
      let labelAt: Point2D;
      let labelDx = 0;
      if (edge.from === edge.to) {
        const loop: Point2D[] = Array.from({ length: 25 }, (_, k) => {
          const a = (2 * Math.PI * k) / 24;
          return [from[0] + 14 * ux * Math.sin(a), from[1] + (VERTEX_RADIUS + 14 - 14 * Math.cos(a)) * uy];
        });
        primitives.push({ kind: 'polyline', id: edge.id, points: loop, stroke: theme.slots.axis, width: 1.5 });
        labelAt = [from[0], from[1] + (VERTEX_RADIUS + 30) * uy];
      } else {
        primitives.push({ kind: 'line', id: edge.id, from, to, stroke: theme.slots.axis, width: 1.5 });
        labelAt = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
        const vx = (to[0] - from[0]) / ux;
        const vy = (to[1] - from[1]) / uy;
        const length = Math.hypot(vx, vy);
        if (Math.abs(vy) > Math.abs(vx)) labelDx = 10;
        if (edge.directed && length > 0) {
          const dirX = vx / length;
          const dirY = vy / length;
          const back = (distance: number, side: number): Point2D => [
            to[0] - (dirX * distance + dirY * side) * ux,
            to[1] - (dirY * distance - dirX * side) * uy,
          ];
          primitives.push({
            kind: 'polyline',
            id: `${edge.id}-arrow`,
            points: [back(VERTEX_RADIUS, 0), back(VERTEX_RADIUS + 10, 5), back(VERTEX_RADIUS + 10, -5)],
            closed: true,
            fill: theme.slots.axis,
            stroke: theme.slots.axis,
            width: 1,
          });
        }
      }
      const label = edge.label ?? (graph.weighted ? String(edge.weight) : undefined);
      if (label !== undefined) {
        primitives.push({ kind: 'text', id: `${edge.id}-label`, at: labelAt, text: label, fill: theme.slots.primary, fontSize: 11, align: 'middle', dx: labelDx, dy: -4 });
      }
    }
    for (const vertex of graph.vertices) {
      const center = at[vertex]!;
      primitives.push(
        { kind: 'circle', id: `${graph.id}-${vertex}`, center, radiusPx: VERTEX_RADIUS, fill: theme.slots.canvas, stroke: theme.slots.primary, width: 2 },
        { kind: 'text', id: `${graph.id}-${vertex}-label`, at: center, text: vertex, fill: theme.slots.ink, fontSize: 11, align: 'middle', dy: 4 },
      );
    }
    return deepFreeze({ kind: 'layer', id: `entity-${index}-${graph.id}`, primitives });
  });
}
