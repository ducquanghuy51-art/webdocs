import {
  buildArcControlPoint,
  sampleEllipticalOrbit,
  sampleQuadraticBezier,
} from '../paths';
import { resolveDirectionOffset } from '../../motion/physics';
import type { AnimationPreset, MotionPathAnimationName } from '../types';

export const MOTION_PATH_ANIMATION_PRESETS: Record<
  MotionPathAnimationName,
  AnimationPreset
> = {
  'line-draw-stroke': {
    id: 'line-draw-stroke',
    name: 'Keynote Line Draw',
    tagline: 'Vẽ từng nét đường viền, đồ thị & mũi tên SVG theo pathLength 0 → 1',
    description:
      'Tái hiện Apple Keynote Line Draw với đầu bút sáng trượt mượt quanh đường nét SVG; dùng trực tiếp qua <SlideSvgPathDraw /> hoặc bọc thẻ bằng <SlideMotionBlock />.',
    durationLabel: '820ms · Line Draw',
    phase: 'motion-path',
    origin: 'keynote',
    targetKinds: ['svg-diagram', 'card', 'math', 'any'],
    recommendedStyles: ['blueprint-studio', 'academic-editorial', 'obsidian-kinetic'],
    defaultDurationMs: 820,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    overlayKind: 'line-draw-stroke',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => ({
      inactive: { opacity: 0.08, scale: 0.99 },
      active: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: Math.max(0.26, ctx.durationSec * 0.55),
          delay: ctx.delaySec + ctx.durationSec * 0.25,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    }),
  },

  'path-arc-glide': {
    id: 'path-arc-glide',
    name: 'Curved Arc Motion Path',
    tagline: 'Lướt theo quỹ đạo cong Bezier parabol mềm mại chuẩn PPT Arcs',
    description:
      'Thay thế chuyển động đường thẳng khô cứng bằng đường cong parabol lấy mẫu mượt mà, tạo cảm giác khí động học cho chuyển đổi trạng thái và biểu đồ.',
    durationLabel: '760ms · Bezier Arc',
    phase: 'motion-path',
    origin: 'both',
    targetKinds: ['card', 'svg-diagram', 'math', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial', 'blueprint-studio'],
    defaultDurationMs: 760,
    defaultDirection: 'right',
    defaultDistancePx: 84,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const span = Math.round(Math.max(40, ctx.distancePx) * ctx.intensity);
      const start = resolveDirectionOffset(
        ctx.direction === 'center' ? 'right' : ctx.direction,
        span,
      );
      const end = { x: 0, y: 0 };
      const curvature = Math.round(Math.max(26, span * 0.48));
      const control = buildArcControlPoint(start, end, curvature);
      const sampled = sampleQuadraticBezier(start, control, end, 12);
      const xs = sampled.map((pt) => pt.x);
      const ys = sampled.map((pt) => pt.y);
      const opacities = sampled.map((_, idx) =>
        idx === 0 ? 0 : idx === 1 ? 0.65 : 1,
      );

      return {
        inactive: { opacity: 0, x: start.x, y: start.y, scale: 0.94 },
        active: {
          opacity: opacities,
          x: xs,
          y: ys,
          scale: 1,
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      };
    },
  },

  'path-orbit-loop': {
    id: 'path-orbit-loop',
    name: 'Orbital Loop Path',
    tagline: 'Quỹ đạo tròn/elip khép kín quanh tâm điểm chuẩn PPT Shapes Loop',
    description:
      'Di chuyển mượt theo quỹ đạo elip khép kín lấy mẫu 24 điểm không giật mối nối, lý tưởng minh họa chu trình lặp, hồi quy và tương tác tuần hoàn.',
    durationLabel: '2600ms · Orbit',
    phase: 'motion-path',
    origin: 'powerpoint',
    targetKinds: ['svg-diagram', 'card', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 2600,
    defaultDirection: 'right',
    defaultDistancePx: 14,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const rx = Number((Math.min(28, Math.max(8, ctx.distancePx || 14)) * ctx.intensity).toFixed(2));
      const ry = Number((rx * 0.62).toFixed(2));
      const clockwise = ctx.direction !== 'left';
      const points = sampleEllipticalOrbit(rx, ry, 24, -90, clockwise);
      const loopRepeat =
        ctx.printMode || ctx.reducedMotion
          ? 0
          : ctx.repeat > 0
            ? ctx.repeat
            : Number.POSITIVE_INFINITY;

      return {
        inactive: { opacity: 1, x: 0, y: 0 },
        active: {
          opacity: 1,
          x: points.map((p) => p.x),
          y: points.map((p) => p.y),
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            ease: 'linear',
            repeat: loopRepeat,
          },
        },
      };
    },
  },

  'spring-magnet-snap': {
    id: 'spring-magnet-snap',
    name: 'Elastic Waypoint Snap',
    tagline: 'Bật vật thể qua các điểm neo tọa độ (A → B → C) có quán tính đàn hồi',
    description:
      'Đưa đối tượng di chuyển theo chuỗi mốc neo rời rạc rồi hít chặt vào vị trí đích với nhịp khóa spring dứt khoát — cực hợp minh họa con trỏ thuật toán.',
    durationLabel: '860ms · Waypoints',
    phase: 'motion-path',
    origin: 'keynote',
    targetKinds: ['card', 'svg-diagram', 'code', 'any'],
    recommendedStyles: ['blueprint-studio', 'obsidian-kinetic'],
    defaultDurationMs: 860,
    defaultDirection: 'right',
    defaultDistancePx: 68,
    defaultEasing: 'spring-snappy',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const span = Math.round(Math.max(36, ctx.distancePx) * ctx.intensity);
      const dirSign = ctx.direction === 'left' ? 1 : -1;
      const aX = dirSign * span;
      const bX = Math.round(dirSign * span * 0.42);
      const bY = Math.round(-Math.min(22, span * 0.28));

      return {
        inactive: { opacity: 0, x: aX, y: 0, scale: 0.92 },
        active: {
          opacity: [0, 1, 1, 1, 1],
          x: [aX, bX, bX, -dirSign * 4, 0],
          y: [0, bY, bY, 0, 0],
          scale: [0.92, 1.03, 0.985, 1.02, 1],
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            times: [0, 0.42, 0.56, 0.84, 1],
            ease: [0.22, 1, 0.36, 1],
          },
        },
      };
    },
  },

  'stagger-cascade-grid': {
    id: 'stagger-cascade-grid',
    name: 'Architectural Grid Cascade',
    tagline: 'Làn sóng chéo 2D với nhịp tỷ lệ vàng 55ms cho lưới thẻ nội dung',
    description:
      'Điều phối đồng bộ nhóm 3–6 thẻ trượt nổi có độ nén nhẹ theo sóng chéo 2D chuẩn thiết kế biên tập, tạo cảm giác mạch lạc cho Pillar Grid và Roadmap.',
    durationLabel: '520ms · 55ms Wave',
    phase: 'motion-path',
    origin: 'signature',
    targetKinds: ['card', 'any'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 520,
    defaultDirection: 'up',
    defaultDistancePx: 26,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const dist = Math.round(ctx.distancePx * ctx.intensity);
      const offset = resolveDirectionOffset(
        ctx.direction === 'center' ? 'up' : ctx.direction,
        dist,
      );
      return {
        inactive: {
          opacity: 0,
          x: offset.x,
          y: offset.y,
          scale: 0.95,
        },
        active: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
        },
      };
    },
  },

  'code-line-spotlight': {
    id: 'code-line-spotlight',
    name: 'Algorithm Line Tracer',
    tagline: 'Thanh trượt sáng lướt mượt qua từng khối dòng mã đồng bộ StepContext',
    description:
      'Con trỏ đèn rọi mã nguồn trượt mượt theo spring dọc thanh lề trái và làm nổi bật vùng thực thi hiện tại trong SlideCodeBlock & CodeWalkthrough.',
    durationLabel: '420ms · Tracer',
    phase: 'motion-path',
    origin: 'signature',
    targetKinds: ['code', 'card', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio', 'academic-editorial'],
    defaultDurationMs: 420,
    defaultDirection: 'down',
    defaultDistancePx: 0,
    defaultEasing: 'spring-snappy',
    overlayKind: 'code-line-spotlight',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: () => ({
      inactive: { opacity: 1, scale: 1 },
      active: { opacity: 1, scale: 1 },
    }),
  },
};
