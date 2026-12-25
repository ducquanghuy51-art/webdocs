import {
  resolveDirectionOffset,
  resolveDirectionalClipInset,
} from '../../motion/physics';
import type { AnimationPreset, EntranceAnimationName } from '../types';

export const ENTRANCE_ANIMATION_PRESETS: Record<EntranceAnimationName, AnimationPreset> = {
  appear: {
    id: 'appear',
    name: 'Instant Appear',
    tagline: 'Xuất hiện tức thì 0ms chuẩn PowerPoint & Keynote tốc độ cao',
    description:
      'Hiển thị đối tượng ngay lập tức không có độ trễ chuyển động, phù hợp cho chuỗi chứng minh dài hoặc chế độ giảm chuyển động.',
    durationLabel: '0ms · Instant',
    phase: 'entrance',
    origin: 'both',
    targetKinds: ['any', 'text', 'math', 'card', 'svg-diagram', 'code'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 0,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'appear',
    resolveTargets: () => ({
      inactive: { opacity: 0, x: 0, y: 0, scale: 1 },
      active: { opacity: 1, x: 0, y: 0, scale: 1 },
    }),
  },

  'dissolve-in': {
    id: 'dissolve-in',
    name: 'Soft Dissolve',
    tagline: 'Hòa tan mượt chuẩn Apple Keynote Dissolve & PPT Fade',
    description:
      'Tăng độ rõ mượt từ 0 đến 1 theo đường cong Apple Quintic êm mắt, giữ nguyên vị trí bố cục tuyệt đối.',
    durationLabel: '380ms · Quintic',
    phase: 'entrance',
    origin: 'both',
    targetKinds: ['any', 'text', 'math', 'card', 'svg-diagram', 'code'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 380,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: () => ({
      inactive: { opacity: 0, x: 0, y: 0, scale: 1 },
      active: { opacity: 1, x: 0, y: 0, scale: 1 },
    }),
  },

  'fly-in': {
    id: 'fly-in',
    name: 'Directional Fly In',
    tagline: 'Bay vào sắc nét từ 4 biên kèm giảm tốc mượt ở 30% cuối',
    description:
      'Tái hiện chuẩn PowerPoint Fly In & Keynote Move In với đường cong Cinema Expo hãm tốc êm ái, loại bỏ hoàn toàn cảm giác dừng giật cứng.',
    durationLabel: '520ms · Cinema Expo',
    phase: 'entrance',
    origin: 'both',
    targetKinds: ['card', 'svg-diagram', 'text', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 520,
    defaultDirection: 'right',
    defaultDistancePx: 112,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const scaledDistance = Math.round(ctx.distancePx * ctx.intensity);
      const offset = resolveDirectionOffset(
        ctx.direction === 'center' ? 'up' : ctx.direction,
        scaledDistance,
      );
      return {
        inactive: { opacity: 0, x: offset.x, y: offset.y, scale: 1 },
        active: { opacity: 1, x: 0, y: 0, scale: 1 },
      };
    },
  },

  'float-in': {
    id: 'float-in',
    name: 'Editorial Float Up',
    tagline: 'Trượt nhẹ 24px kết hợp hòa tan tinh tế kiểu PPT Float In',
    description:
      'Đối tượng nổi nhẹ vào đúng vị trí theo trục hướng chọn kèm giảm tốc mượt ở đoạn cuối, tạo nhịp đọc tự nhiên không gây phân tâm.',
    durationLabel: '460ms · Quintic',
    phase: 'entrance',
    origin: 'both',
    targetKinds: ['any', 'text', 'math', 'card'],
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    defaultDurationMs: 460,
    defaultDirection: 'up',
    defaultDistancePx: 24,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const scaledDistance = Math.round(ctx.distancePx * ctx.intensity);
      const offset = resolveDirectionOffset(ctx.direction, scaledDistance);
      return {
        inactive: { opacity: 0, x: offset.x, y: offset.y, scale: 1 },
        active: { opacity: 1, x: 0, y: 0, scale: 1 },
      };
    },
  },

  'keynote-pop': {
    id: 'keynote-pop',
    name: 'Keynote Elastic Pop',
    tagline: 'Phóng đàn hồi 0.72 → 1.04 → 1 chuẩn spring Apple Keynote',
    description:
      'Bật nổi sắc nét với nhịp đàn hồi tinh tế được cân chỉnh riêng cho thẻ KPI, huy hiệu và mốc trọng tâm mà không rung thừa.',
    durationLabel: '500ms · Spring Pop',
    phase: 'entrance',
    origin: 'keynote',
    targetKinds: ['card', 'math', 'svg-diagram', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    defaultDurationMs: 500,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'spring-snappy',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const startScale = Number(Math.max(0.58, 1 - 0.28 * ctx.intensity).toFixed(3));
      const overshootScale = Number((1 + 0.042 * ctx.intensity).toFixed(3));
      return {
        inactive: { opacity: 0, scale: startScale },
        active: {
          opacity: [0, 1, 1],
          scale: [startScale, overshootScale, 1],
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            times: [0, 0.62, 1],
            ease: [0.22, 1, 0.36, 1],
          },
        },
        containerStyle: { transformOrigin: 'center center' },
      };
    },
  },

  'scale-expand': {
    id: 'scale-expand',
    name: 'Grow & Turn',
    tagline: 'Mở rộng kích thước 0.84 → 1 kèm xoay nhẹ khóa trục chuẩn xác',
    description:
      'Phóng mượt từ tỷ lệ thu gọn về 100% kết hợp độ nghiêng tinh tế rồi khóa chuẩn vào lưới, tạo điểm nhấn sắc nét cho thẻ và sơ đồ.',
    durationLabel: '480ms · Cinema Expo',
    phase: 'entrance',
    origin: 'both',
    targetKinds: ['card', 'svg-diagram', 'math', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 480,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const startScale = Number(Math.max(0.68, 1 - 0.18 * ctx.intensity).toFixed(3));
      const startRotate =
        ctx.direction === 'left'
          ? 6 * ctx.intensity
          : ctx.direction === 'right'
            ? -6 * ctx.intensity
            : -4.5 * ctx.intensity;
      return {
        inactive: { opacity: 0, scale: startScale, rotate: Number(startRotate.toFixed(2)) },
        active: { opacity: 1, scale: 1, rotate: 0 },
        containerStyle: { transformOrigin: 'center center' },
      };
    },
  },

  'wipe-reveal': {
    id: 'wipe-reveal',
    name: 'Clip Wipe In',
    tagline: 'Quét màn chắn clip-path theo 4 hướng không làm xô lệch bố cục',
    description:
      'Hé lộ đối tượng bằng mặt nạ hình học sắc cạnh chuẩn PowerPoint & Keynote Wipe, đặc biệt sạch cho biểu đồ kỹ thuật và dải chú thích.',
    durationLabel: '540ms · Cinema Expo',
    phase: 'entrance',
    origin: 'both',
    targetKinds: ['svg-diagram', 'card', 'math', 'code', 'any'],
    recommendedStyles: ['blueprint-studio', 'academic-editorial'],
    defaultDurationMs: 540,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const hiddenClip = resolveDirectionalClipInset(ctx.direction, 'reveal');
      return {
        inactive: {
          opacity: 0.01,
          clipPath: hiddenClip,
        },
        active: {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
        },
      };
    },
  },

  'split-open': {
    id: 'split-open',
    name: 'Center Split Reveal',
    tagline: 'Mở bung đối xứng từ trục trung tâm sang hai phía ngang/dọc',
    description:
      'Tái hiện chuẩn PowerPoint Split Out với mặt nạ clip-path tách đôi đối xứng, tạo cảm giác trang trọng cho khung định lý và banner.',
    durationLabel: '520ms · Cinema Expo',
    phase: 'entrance',
    origin: 'powerpoint',
    targetKinds: ['math', 'card', 'text', 'any'],
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    defaultDurationMs: 520,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const isVerticalSplit = ctx.direction === 'up' || ctx.direction === 'down';
      const hiddenClip = isVerticalSplit
        ? 'inset(50% 0% 50% 0%)'
        : 'inset(0% 50% 0% 50%)';
      return {
        inactive: {
          opacity: 0.01,
          clipPath: hiddenClip,
        },
        active: {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
        },
      };
    },
  },

  'blur-focus-in': {
    id: 'blur-focus-in',
    name: 'Keynote Blur Focus',
    tagline: 'Lấy nét quang học từ blur(12px) + scale 1.04 về độ sắc tuyệt đối',
    description:
      'Hiệu ứng Blur kinh điển của Apple Keynote chuyển mượt từ trường ảnh nhòe sâu về mặt phẳng sắc nét, nâng tầm các câu trích dẫn và tiêu đề.',
    durationLabel: '560ms · Quintic',
    phase: 'entrance',
    origin: 'keynote',
    targetKinds: ['text', 'math', 'card', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    defaultDurationMs: 560,
    defaultDirection: 'center',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const blurPx = Math.round(12 * ctx.intensity);
      const startScale = Number((1 + 0.04 * ctx.intensity).toFixed(3));
      return {
        inactive: {
          opacity: 0,
          scale: startScale,
          filter: `blur(${blurPx}px)`,
        },
        active: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
        },
      };
    },
  },

  'drop-bounce': {
    id: 'drop-bounce',
    name: 'Gravity Drop & Settle',
    tagline: 'Rơi trọng lực kèm đúng 1 nhịp nảy ngắn có tiết chế chuẩn mực',
    description:
      'Phiên bản tinh chỉnh điện ảnh của Keynote Drop & PPT Bounce — chạm đáy dứt khoát và ổn định sau đúng một nhịp bật nhẹ, không sến.',
    durationLabel: '660ms · Gravity',
    phase: 'entrance',
    origin: 'both',
    targetKinds: ['card', 'svg-diagram', 'any'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic'],
    defaultDurationMs: 660,
    defaultDirection: 'down',
    defaultDistancePx: 64,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const dropPx = Math.round(Math.max(36, ctx.distancePx) * ctx.intensity);
      const bouncePx = Math.round(Math.min(16, dropPx * 0.16));
      return {
        inactive: { opacity: 0, y: -dropPx, scale: 0.98 },
        active: {
          opacity: [0, 1, 1, 1],
          y: [-dropPx, 0, -bouncePx, 0],
          scale: [0.98, 1.01, 0.995, 1],
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            times: [0, 0.56, 0.78, 1],
            ease: [0.22, 1, 0.36, 1],
          },
        },
      };
    },
  },

  'anvil-impact': {
    id: 'anvil-impact',
    name: 'Keynote Anvil Slam',
    tagline: 'Đập xuống dứt khoát kèm vi chấn động 3px và quầng chấn đáy',
    description:
      'Tái hiện huyền thoại Apple Keynote Anvil: phóng rơi trọng lượng cao, khóa khung kèm rung chấn vi mô ngắn và tia sáng lan nhẹ ở chân khối.',
    durationLabel: '640ms · Impact',
    phase: 'entrance',
    origin: 'keynote',
    targetKinds: ['card', 'text', 'math', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 640,
    defaultDirection: 'down',
    defaultDistancePx: 84,
    defaultEasing: 'cinema-expo',
    overlayKind: 'anvil-impact',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const dropPx = Math.round(Math.max(48, ctx.distancePx) * ctx.intensity);
      const startScale = Number((1 + 0.16 * ctx.intensity).toFixed(3));
      const shakeX = Number((3.2 * ctx.intensity).toFixed(2));
      const shakeY = Number((2.2 * ctx.intensity).toFixed(2));
      return {
        inactive: { opacity: 0, y: -dropPx, scale: startScale, x: 0 },
        active: {
          opacity: [0, 1, 1, 1, 1, 1],
          y: [-dropPx, 0, shakeY, -shakeY * 0.6, shakeY * 0.3, 0],
          x: [0, 0, -shakeX, shakeX * 0.85, -shakeX * 0.4, 0],
          scale: [startScale, 0.985, 1.008, 0.996, 1, 1],
          transition: {
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            times: [0, 0.42, 0.56, 0.7, 0.85, 1],
            ease: [0.16, 1, 0.3, 1],
          },
        },
        containerStyle: { transformOrigin: 'center bottom' },
      };
    },
  },

  'flip-3d-in': {
    id: 'flip-3d-in',
    name: '3D Perspective Flip In',
    tagline: 'Lật 3D từ góc ±82° trong không gian phối cảnh 1200px',
    description:
      'Xoay mở đối tượng quanh trục bản lề 3D mượt mà kiểu Keynote Flip & PPT Swivel, lý tưởng cho thẻ định nghĩa và bảng so sánh.',
    durationLabel: '640ms · 3D Flip',
    phase: 'entrance',
    origin: 'both',
    targetKinds: ['card', 'math', 'svg-diagram', 'any'],
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial', 'blueprint-studio'],
    defaultDurationMs: 640,
    defaultDirection: 'up',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    perspectivePx: 1200,
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const angle = Math.round(78 * ctx.intensity);
      const isHorizontalAxis = ctx.direction === 'left' || ctx.direction === 'right';
      if (isHorizontalAxis) {
        const startRotateY = ctx.direction === 'left' ? angle : -angle;
        return {
          inactive: {
            opacity: 0,
            rotateY: startRotateY,
            rotateX: 0,
            scale: 0.94,
          },
          active: {
            opacity: 1,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
          },
          containerStyle: {
            transformStyle: 'preserve-3d',
            transformOrigin: ctx.direction === 'left' ? 'right center' : 'left center',
            backfaceVisibility: 'hidden',
          },
        };
      }

      const startRotateX = ctx.direction === 'down' ? angle : -angle;
      return {
        inactive: {
          opacity: 0,
          rotateX: startRotateX,
          rotateY: 0,
          scale: 0.94,
        },
        active: {
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
        },
        containerStyle: {
          transformStyle: 'preserve-3d',
          transformOrigin: ctx.direction === 'down' ? 'center top' : 'center bottom',
          backfaceVisibility: 'hidden',
        },
      };
    },
  },
};
