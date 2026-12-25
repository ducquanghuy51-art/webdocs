import {
  resolveDirectionalClipInset,
  resolveExitDirectionOffset,
} from '../../motion/physics';
import type { AnimationPreset, ExitAnimationName } from '../types';

export const EXIT_ANIMATION_PRESETS: Record<ExitAnimationName, AnimationPreset> = {
  'dissolve-out': {
    id: 'dissolve-out',
    name: 'Soft Dissolve Out',
    tagline: 'Tan mờ êm ái nhường không gian sân khấu chuẩn Keynote & PPT',
    description:
      'Giữ đối tượng hiển thị rõ trước khi đến bước rút lui, sau đó làm mờ dần mượt mà về 0 mà không gây giật bố cục xung quanh.',
    durationLabel: '360ms · Quintic',
    phase: 'exit',
    origin: 'both',
    targetKinds: ['any', 'text', 'math', 'card', 'svg-diagram', 'code'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 360,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-out',
    resolveTargets: () => ({
      inactive: { opacity: 1, x: 0, y: 0, scale: 1 },
      active: { opacity: 0, x: 0, y: 0, scale: 1 },
    }),
  },

  'fly-out': {
    id: 'fly-out',
    name: 'Directional Fly Out',
    tagline: 'Tăng tốc lướt gọn ra khỏi biên theo 4 hướng nhường sân khấu',
    description:
      'Đưa giả thiết cũ hoặc bước trung gian thoát nhanh theo hướng chỉ định chuẩn PowerPoint Fly Out & Keynote Move Out.',
    durationLabel: '460ms · Cinema Expo',
    phase: 'exit',
    origin: 'both',
    targetKinds: ['card', 'text', 'svg-diagram', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 460,
    defaultDirection: 'left',
    defaultDistancePx: 112,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-out',
    resolveTargets: (ctx) => {
      const scaledDistance = Math.round(ctx.distancePx * ctx.intensity);
      const offset = resolveExitDirectionOffset(ctx.direction, scaledDistance);
      return {
        inactive: { opacity: 1, x: 0, y: 0, scale: 1 },
        active: { opacity: 0, x: offset.x, y: offset.y, scale: 1 },
      };
    },
  },

  'scale-vanish': {
    id: 'scale-vanish',
    name: 'Shrink & Vanish',
    tagline: 'Thu gọn mượt về tâm điểm 1 → 0.82 kèm hòa tan tinh tế',
    description:
      'Thu nhỏ đối tượng về trục trung tâm kết hợp giảm độ mờ chuẩn Keynote Scale Out & PPT Shrink, gọn gàng cho hộp chú giải phụ.',
    durationLabel: '400ms · Quintic',
    phase: 'exit',
    origin: 'both',
    targetKinds: ['card', 'math', 'svg-diagram', 'any'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic'],
    defaultDurationMs: 400,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-out',
    resolveTargets: (ctx) => {
      const endScale = Number(Math.max(0.64, 1 - 0.18 * ctx.intensity).toFixed(3));
      return {
        inactive: { opacity: 1, scale: 1 },
        active: { opacity: 0, scale: endScale },
        containerStyle: { transformOrigin: 'center center' },
      };
    },
  },

  'blur-vaporize': {
    id: 'blur-vaporize',
    name: 'Optical Blur Out',
    tagline: 'Nhòa dần vào hậu cảnh với blur(12px) và mở nhẹ scale 1.05',
    description:
      'Tái hiện chuẩn Apple Keynote Blur Out: phóng nhẹ tiêu cự đồng thời làm nhòe quang học khiến đối tượng tan biến mượt vào không gian nền.',
    durationLabel: '480ms · Quintic',
    phase: 'exit',
    origin: 'keynote',
    targetKinds: ['text', 'card', 'math', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    defaultDurationMs: 480,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-out',
    resolveTargets: (ctx) => {
      const blurPx = Math.round(12 * ctx.intensity);
      const endScale = Number((1 + 0.05 * ctx.intensity).toFixed(3));
      return {
        inactive: { opacity: 1, scale: 1, filter: 'blur(0px)' },
        active: { opacity: 0, scale: endScale, filter: `blur(${blurPx}px)` },
      };
    },
  },

  'wipe-dismiss': {
    id: 'wipe-dismiss',
    name: 'Clean Wipe Out',
    tagline: 'Thu gọn mặt nạ clip-path sắc nét xóa sạch giả thiết cũ',
    description:
      'Quét xóa dứt khoát đối tượng bằng mặt nạ clip-path theo chiều tiến chuẩn PPT Wipe Out, lý tưởng trước khi thay thế công thức hoặc số liệu mới.',
    durationLabel: '480ms · Cinema Expo',
    phase: 'exit',
    origin: 'both',
    targetKinds: ['svg-diagram', 'card', 'math', 'code', 'any'],
    recommendedStyles: ['blueprint-studio', 'academic-editorial'],
    defaultDurationMs: 480,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-out',
    resolveTargets: (ctx) => {
      const dismissedClip = resolveDirectionalClipInset(ctx.direction, 'dismiss');
      return {
        inactive: {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
        },
        active: {
          opacity: 0.01,
          clipPath: dismissedClip,
        },
      };
    },
  },

  'collapse-fold-out': {
    id: 'collapse-fold-out',
    name: '3D Fold Away',
    tagline: 'Gập bản lề 3D 75° rút lui có chiều sâu không gian',
    description:
      'Lật gập thẻ kiến thức hoặc sơ đồ theo trục bản lề 3D trong perspective 1200px rồi mờ dần, giữ tính liên tục không gian khi quay lại bước trước.',
    durationLabel: '540ms · 3D Fold',
    phase: 'exit',
    origin: 'keynote',
    targetKinds: ['card', 'svg-diagram', 'math', 'any'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 540,
    defaultDirection: 'up',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    perspectivePx: 1200,
    reducedMotionFallback: 'dissolve-out',
    resolveTargets: (ctx) => {
      const angle = Math.round(75 * ctx.intensity);
      const isHorizontalAxis = ctx.direction === 'left' || ctx.direction === 'right';
      if (isHorizontalAxis) {
        const endRotateY = ctx.direction === 'left' ? -angle : angle;
        return {
          inactive: { opacity: 1, rotateY: 0, rotateX: 0, scale: 1 },
          active: { opacity: 0, rotateY: endRotateY, rotateX: 0, scale: 0.94 },
          containerStyle: {
            transformStyle: 'preserve-3d',
            transformOrigin: ctx.direction === 'left' ? 'left center' : 'right center',
            backfaceVisibility: 'hidden',
          },
        };
      }

      const endRotateX = ctx.direction === 'down' ? -angle : angle;
      return {
        inactive: { opacity: 1, rotateX: 0, rotateY: 0, scale: 1 },
        active: { opacity: 0, rotateX: endRotateX, rotateY: 0, scale: 0.94 },
        containerStyle: {
          transformStyle: 'preserve-3d',
          transformOrigin: ctx.direction === 'down' ? 'center bottom' : 'center top',
          backfaceVisibility: 'hidden',
        },
      };
    },
  },
};
