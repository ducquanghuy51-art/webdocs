import type { Variants } from 'motion/react';
import type { TransitionPreset } from '../types';

export type Spatial3DTransitionName =
  | 'cube-rotate'
  | 'flip-card'
  | 'doorway'
  | 'page-curl-peel'
  | 'revolve-swing'
  | 'carousel-orbit'
  | 'drape-curtain';

export const SPATIAL_3D_TRANSITION_PRESETS: Record<Spatial3DTransitionName, TransitionPreset> = {
  'cube-rotate': {
    id: 'cube-rotate',
    name: '3D Cube',
    tagline: 'Apple Keynote Cube / PPT Cube · Xoay lập phương 90° chuẩn hình học',
    description:
      'Xoay khối lập phương 90° khóa sát mép cạnh giữa 2 mặt trên sân khấu 1280×720 không hở khe, tích hợp lớp đổ bóng ánh sáng động chuẩn Apple Keynote.',
    durationLabel: '740ms · 3D cube',
    category: 'spatial-3d',
    origin: 'both',
    renderMode: 'concurrent-3d',
    defaultDurationMs: 740,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    perspectivePx: 1800,
    incomingOnTop: true,
    shading: { enterFrom: 0.44, exitTo: 0.48 },
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ x: '100%', rotateY: 90, transformOrigin: '0% 50%' }),
      center: { x: '0%', rotateY: 0, rotateX: 0 },
      exit: () => ({ x: '-100%', rotateY: -90, transformOrigin: '100% 50%' }),
    },
    transition: { duration: 0.74, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const deg = Math.round(90 * Math.min(1.1, Math.max(0.75, ctx.intensity)));
      switch (ctx.axisDirection) {
        case 'left':
          return {
            enter: { x: '100%', y: '0%', rotateY: deg, rotateX: 0, transformOrigin: '0% 50%' },
            center: { x: '0%', y: '0%', rotateY: 0, rotateX: 0, transformOrigin: '0% 50%' },
            exit: { x: '-100%', y: '0%', rotateY: -deg, rotateX: 0, transformOrigin: '100% 50%' },
          };
        case 'right':
          return {
            enter: { x: '-100%', y: '0%', rotateY: -deg, rotateX: 0, transformOrigin: '100% 50%' },
            center: { x: '0%', y: '0%', rotateY: 0, rotateX: 0, transformOrigin: '100% 50%' },
            exit: { x: '100%', y: '0%', rotateY: deg, rotateX: 0, transformOrigin: '0% 50%' },
          };
        case 'up':
          return {
            enter: { x: '0%', y: '100%', rotateX: -deg, rotateY: 0, transformOrigin: '50% 0%' },
            center: { x: '0%', y: '0%', rotateX: 0, rotateY: 0, transformOrigin: '50% 0%' },
            exit: { x: '0%', y: '-100%', rotateX: deg, rotateY: 0, transformOrigin: '50% 100%' },
          };
        case 'down':
          return {
            enter: { x: '0%', y: '-100%', rotateX: deg, rotateY: 0, transformOrigin: '50% 100%' },
            center: { x: '0%', y: '0%', rotateX: 0, rotateY: 0, transformOrigin: '50% 100%' },
            exit: { x: '0%', y: '100%', rotateX: -deg, rotateY: 0, transformOrigin: '50% 0%' },
          };
      }
    },
  },

  'flip-card': {
    id: 'flip-card',
    name: '3D Studio Flip',
    tagline: 'Keynote Flip / PPT Flip · Lật thẻ 180° có nhịp lùi lấy đà',
    description:
      'Lật mặt 180° theo trục Y hoặc X với backface-visibility ẩn mặt sau hoàn hảo, kết hợp độ lùi nhẹ scale 0.88 và ánh sáng chuyển sắc khi đi qua góc 90°.',
    durationLabel: '760ms · 180° flip',
    category: 'spatial-3d',
    origin: 'both',
    renderMode: 'concurrent-3d',
    defaultDurationMs: 760,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    perspectivePx: 1800,
    incomingOnTop: true,
    shading: { enterFrom: 0.42, exitTo: 0.42 },
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ rotateY: 180, scale: 0.88 }),
      center: { rotateY: 0, rotateX: 0, scale: 1 },
      exit: () => ({ rotateY: -180, scale: 0.88 }),
    },
    transition: { duration: 0.76, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const dipScale = Number((1 - 0.12 * ctx.intensity).toFixed(3));
      const vertical = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';
      const sign = ctx.axisDirection === 'left' || ctx.axisDirection === 'down' ? 1 : -1;

      if (vertical) {
        return {
          enter: { rotateX: sign * 180, rotateY: 0, scale: dipScale, transformOrigin: '50% 50%' },
          center: { rotateX: 0, rotateY: 0, scale: 1, transformOrigin: '50% 50%' },
          exit: { rotateX: -sign * 180, rotateY: 0, scale: dipScale, transformOrigin: '50% 50%' },
        };
      }

      return {
        enter: { rotateY: sign * 180, rotateX: 0, scale: dipScale, transformOrigin: '50% 50%' },
        center: { rotateY: 0, rotateX: 0, scale: 1, transformOrigin: '50% 50%' },
        exit: { rotateY: -sign * 180, rotateX: 0, scale: dipScale, transformOrigin: '50% 50%' },
      };
    },
  },

  doorway: {
    id: 'doorway',
    name: '3D Doorway',
    tagline: 'Apple Keynote Doorway / PPT Doors · Tách đôi cánh cửa mở vào chiều sâu',
    description:
      'Slide cũ tách đôi thành hai cánh cửa mở bản lề 3D sang hai bên (±82°) có đổ bóng ánh sáng trong khi slide mới tiến thẳng từ chiều sâu 3D ra chính diện.',
    durationLabel: '820ms · hinged 3D',
    category: 'spatial-3d',
    origin: 'both',
    renderMode: 'split-panels',
    splitPanelKind: 'doorway',
    defaultDurationMs: 820,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    perspectivePx: 1600,
    incomingOnTop: false,
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ scale: 0.84, opacity: 0.4 }),
      center: { scale: 1, opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.82, ease: [0.16, 1, 0.3, 1] },
    resolveVariants: (): Variants => ({
      enter: { scale: 0.84, opacity: 0.4 },
      center: { scale: 1, opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'page-curl-peel': {
    id: 'page-curl-peel',
    name: 'Editorial Page Curl',
    tagline: 'Keynote Page Flip / PPT Page Curl · Lật trang sách có bóng uốn cong',
    description:
      'Lật trang tài liệu quanh gáy trái/phải với dải ánh sáng uốn cong phản chiếu trên mặt giấy và bóng đổ mềm quét ngang qua trang mới phía dưới.',
    durationLabel: '820ms · book peel',
    category: 'spatial-3d',
    origin: 'both',
    renderMode: 'split-panels',
    splitPanelKind: 'page-curl-peel',
    defaultDurationMs: 820,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    perspectivePx: 1900,
    incomingOnTop: false,
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'revolve-swing': {
    id: 'revolve-swing',
    name: 'Corner Pivot',
    tagline: 'Keynote Pivot / PPT Rotate · Xoay quả lắc quanh chốt góc',
    description:
      'Xoay chốt góc trên-trái (hoặc đáy-phải) theo quỹ đạo quả lắc tự nhiên với độ nảy spring chắc tay, mang lại nhịp điệu cơ học sống động cho lịch trình và mốc tiến hóa.',
    durationLabel: '640ms · corner pivot',
    category: 'spatial-3d',
    origin: 'keynote',
    renderMode: 'concurrent',
    defaultDurationMs: 640,
    defaultDirection: 'left',
    defaultEasing: 'spring-silky',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: (direction: number) => ({
        rotate: direction >= 0 ? -90 : 90,
        opacity: 0,
        transformOrigin: '0% 0%',
      }),
      center: { rotate: 0, opacity: 1, transformOrigin: '0% 0%' },
      exit: (direction: number) => ({
        rotate: direction >= 0 ? 90 : -90,
        opacity: 0,
        transformOrigin: '0% 0%',
      }),
    },
    transition: { type: 'spring', stiffness: 210, damping: 26, mass: 1 },
    resolveVariants: (ctx): Variants => {
      const angle = Math.round(78 * Math.min(1.15, Math.max(0.65, ctx.intensity)));
      const pivot =
        ctx.axisDirection === 'right' || ctx.axisDirection === 'down' ? '100% 100%' : '0% 0%';
      const enterDeg = ctx.axisDirection === 'left' || ctx.axisDirection === 'up' ? -angle : angle;
      return {
        enter: { rotate: enterDeg, opacity: 0, transformOrigin: pivot },
        center: { rotate: 0, opacity: 1, transformOrigin: pivot },
        exit: { rotate: -enterDeg, opacity: 0, transformOrigin: pivot },
      };
    },
  },

  'carousel-orbit': {
    id: 'carousel-orbit',
    name: '3D Gallery Carousel',
    tagline: 'PPT Gallery / Keynote Clothesline · Trưng bày xoay nghiêng không gian',
    description:
      'Slide cũ thu nhẹ và xoay nghiêng lùi về góc trưng bày phòng triển lãm (rotateY ±26°) trong khi slide mới lướt vòng cung từ đối diện vào trung tâm sân khấu.',
    durationLabel: '720ms · gallery arc',
    category: 'spatial-3d',
    origin: 'both',
    renderMode: 'concurrent-3d',
    defaultDurationMs: 720,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    perspectivePx: 1700,
    incomingOnTop: true,
    shading: { enterFrom: 0.28, exitTo: 0.34 },
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ x: '78%', scale: 0.78, rotateY: -26, opacity: 0 }),
      center: { x: '0%', scale: 1, rotateY: 0, opacity: 1 },
      exit: () => ({ x: '-78%', scale: 0.78, rotateY: 26, opacity: 0 }),
    },
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const tilt = Math.round(26 * ctx.intensity);
      const scale = Number((1 - 0.2 * ctx.intensity).toFixed(3));
      const vertical = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';

      if (vertical) {
        const up = ctx.axisDirection === 'up';
        return {
          enter: {
            y: up ? '76%' : '-76%',
            x: '0%',
            scale,
            rotateX: up ? tilt : -tilt,
            rotateY: 0,
            opacity: 0,
          },
          center: { y: '0%', x: '0%', scale: 1, rotateX: 0, rotateY: 0, opacity: 1 },
          exit: {
            y: up ? '-76%' : '76%',
            x: '0%',
            scale,
            rotateX: up ? -tilt : tilt,
            rotateY: 0,
            opacity: 0,
          },
        };
      }

      const left = ctx.axisDirection === 'left';
      return {
        enter: {
          x: left ? '76%' : '-76%',
          y: '0%',
          scale,
          rotateY: left ? -tilt : tilt,
          rotateX: 0,
          opacity: 0,
        },
        center: { x: '0%', y: '0%', scale: 1, rotateY: 0, rotateX: 0, opacity: 1 },
        exit: {
          x: left ? '-76%' : '76%',
          y: '0%',
          scale,
          rotateY: left ? tilt : -tilt,
          rotateX: 0,
          opacity: 0,
        },
      };
    },
  },

  'drape-curtain': {
    id: 'drape-curtain',
    name: 'Theatrical Curtains',
    tagline: 'PowerPoint Curtains · Tách đôi màn sân khấu có nếp rèm 3D',
    description:
      'Hai cánh màn sân khấu xếp nếp ánh sáng 3D kéo dồn mượt sang hai biên cùng độ nén phối cảnh, vén mở trang mới phía sau với nhịp điệu trình diễn trang trọng.',
    durationLabel: '900ms · stage drape',
    category: 'spatial-3d',
    origin: 'powerpoint',
    renderMode: 'split-panels',
    splitPanelKind: 'drape-curtain',
    defaultDurationMs: 900,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    perspectivePx: 1700,
    incomingOnTop: false,
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ scale: 0.94, opacity: 0.7 }),
      center: { scale: 1, opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { scale: 0.94, opacity: 0.7 },
      center: { scale: 1, opacity: 1 },
      exit: { opacity: 0 },
    }),
  },
};
