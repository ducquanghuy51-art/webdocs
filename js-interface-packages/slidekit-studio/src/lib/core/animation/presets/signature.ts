import type { AnimationPreset, SignatureAnimationName } from '../types';

export const SIGNATURE_ANIMATION_PRESETS: Record<
  SignatureAnimationName,
  AnimationPreset
> = {
  'editorial-mask-rise': {
    id: 'editorial-mask-rise',
    name: 'Swiss Masked Line Rise',
    tagline: 'Từng dòng chữ trượt êm từ đường cắt vô hình chuẩn tạp chí Thụy Sĩ',
    description:
      'Hé lộ văn bản hoặc thẻ tiêu đề bằng mặt nạ cắt đường cơ sở mượt mà lệch nhịp 70ms, không lộ khung biên và bảo toàn trọn vẹn dấu tiếng Việt.',
    durationLabel: '640ms · Editorial',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['text', 'card', 'any'],
    recommendedStyles: ['academic-editorial'],
    defaultDurationMs: 640,
    defaultDirection: 'up',
    defaultDistancePx: 28,
    defaultEasing: 'cinema-expo',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const liftPx = Math.round(Math.max(16, ctx.distancePx) * ctx.intensity);
      return {
        inactive: {
          opacity: 0.01,
          y: liftPx,
          clipPath: 'inset(0% 0% 100% 0%)',
        },
        active: {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
        },
      };
    },
  },

  'kinetic-word-blur': {
    id: 'kinetic-word-blur',
    name: 'Apple Keynote Word Blur',
    tagline: 'Từng từ tách nhịp lấy nét quang học blur(10px) → sắc nét tuyệt đối',
    description:
      'Hiệu ứng typography điện ảnh phong cách Apple Keynote Launch: từng từ nổi lên từ chiều sâu quang học rồi giải phóng hoàn toàn bộ lọc blur khi dừng.',
    durationLabel: '680ms · Optical',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['text', 'math', 'card'],
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    defaultDurationMs: 680,
    defaultDirection: 'up',
    defaultDistancePx: 12,
    defaultEasing: 'apple-quint',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const blurPx = Math.round(10 * ctx.intensity);
      const liftPx = Math.round(Math.max(8, ctx.distancePx) * ctx.intensity);
      return {
        inactive: {
          opacity: 0,
          y: liftPx,
          scale: 1.02,
          filter: `blur(${blurPx}px)`,
        },
        active: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
        },
      };
    },
  },

  'typewriter-cursor-cad': {
    id: 'typewriter-cursor-cad',
    name: 'Precision Terminal Type',
    tagline: 'Gõ sắc nét từng ký tự kèm con trỏ khối CAD tự ẩn gọn khi hoàn tất',
    description:
      'Tái hiện thiết bị đầu cuối kỹ thuật với con trỏ khối màu nhấn nhấp nháy chuẩn nhịp; dùng trực tiếp với <SlideKineticText /> hoặc bọc khối bằng <SlideMotionBlock />.',
    durationLabel: '780ms · Terminal',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['text', 'code', 'card'],
    recommendedStyles: ['blueprint-studio', 'obsidian-kinetic'],
    defaultDurationMs: 780,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    overlayKind: 'typewriter-cursor-cad',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: () => ({
      inactive: {
        opacity: 0.01,
        clipPath: 'inset(0% 100% 0% 0%)',
      },
      active: {
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
      },
    }),
  },

  'cipher-decode-reveal': {
    id: 'cipher-decode-reveal',
    name: 'Cryptographic Scramble',
    tagline: 'Giải mã nhanh từ tập ký tự kỹ thuật 01ΔΣλ rồi khóa chặt từng chữ',
    description:
      'Quét giải mã từ trái sang phải mang cảm hứng Keynote công nghệ và mật mã học, bảo toàn chuẩn Unicode tiếng Việt khi khóa kết thúc.',
    durationLabel: '840ms · Cipher',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['text', 'code', 'card'],
    recommendedStyles: ['obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 840,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    overlayKind: 'cipher-decode-reveal',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: () => ({
      inactive: {
        opacity: 0.05,
        clipPath: 'inset(0% 100% 0% 0%)',
      },
      active: {
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
      },
    }),
  },

  'math-term-unfold': {
    id: 'math-term-unfold',
    name: 'KaTeX Formula Choreography',
    tagline: 'Mở khung công thức bằng đường kẻ mảnh rồi quét sáng tiết lộ từng vế',
    description:
      'Lấy cảm hứng từ 3Blue1Brown / Manim: trải mượt công thức toán học KaTeX từ trái sang phải kèm tia quét ánh sáng mỏng rồi tan sạch khi hoàn tất.',
    durationLabel: '760ms · Manim',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['math', 'card', 'text'],
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'],
    defaultDurationMs: 760,
    defaultDirection: 'right',
    defaultDistancePx: 14,
    defaultEasing: 'cinema-expo',
    overlayKind: 'math-term-unfold',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => ({
      inactive: {
        opacity: 0.01,
        x: Math.round(-10 * ctx.intensity),
        clipPath: 'inset(0% 100% 0% 0%)',
      },
      active: {
        opacity: 1,
        x: 0,
        clipPath: 'inset(0% 0% 0% 0%)',
      },
    }),
  },

  'liquid-glass-shimmer': {
    id: 'liquid-glass-shimmer',
    name: 'Liquid Glass Specular Sweep',
    tagline: 'Thẻ kính mờ nổi lên kèm tia phản quang nghiêng 18° lướt qua bề mặt',
    description:
      'Chế tác theo ngôn ngữ Apple Liquid Glass: kết hợp nâng độ sâu mềm mại với vệt phản chiếu quang học lướt nhanh và làm rực viền 1px tinh tế.',
    durationLabel: '720ms · Specular',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['card', 'math', 'any'],
    recommendedStyles: ['obsidian-kinetic'],
    defaultDurationMs: 720,
    defaultDirection: 'right',
    defaultDistancePx: 16,
    defaultEasing: 'apple-quint',
    overlayKind: 'liquid-glass-shimmer',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => ({
      inactive: {
        opacity: 0,
        y: Math.round(14 * ctx.intensity),
        scale: Number((1 - 0.035 * ctx.intensity).toFixed(3)),
      },
      active: {
        opacity: 1,
        y: 0,
        scale: 1,
      },
    }),
  },

  'blueprint-draft-trace': {
    id: 'blueprint-draft-trace',
    name: 'CAD Wireframe-to-Solid',
    tagline: 'Vẽ khung nét đứt + 4 dấu chữ thập tọa độ góc trước khi đổ nền khối',
    description:
      'Hiệu ứng đặc trưng của phong cách Blueprint Studio: phác thảo khung tọa độ CAD trong 45% đầu rồi mới khóa đặc nội dung khối trong 55% sau.',
    durationLabel: '880ms · CAD Trace',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['card', 'svg-diagram', 'math', 'code'],
    recommendedStyles: ['blueprint-studio'],
    defaultDurationMs: 880,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    overlayKind: 'blueprint-draft-trace',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => ({
      inactive: {
        opacity: 0.04,
        scale: 0.985,
      },
      active: {
        opacity: [0.04, 0.25, 1],
        scale: [0.985, 0.995, 1],
        transition: {
          duration: ctx.durationSec,
          delay: ctx.delaySec,
          times: [0, 0.44, 1],
          ease: [0.16, 1, 0.3, 1],
        },
      },
    }),
  },

  'ink-brush-underline': {
    id: 'ink-brush-underline',
    name: 'Sumi-e Hand-Drawn Stroke',
    tagline: 'Nét mực thư pháp SVG biến thiên độ dày tự vẽ gạch chân nhấn từ khóa',
    description:
      'Hiệu ứng đặc trưng của Academic Editorial: giữ đối tượng rõ nét và quét một nét cọ mực hữu cơ mượt mà dọc chân đáy để nhấn luận điểm cốt lõi.',
    durationLabel: '740ms · Sumi-e',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['text', 'math', 'card', 'any'],
    recommendedStyles: ['academic-editorial'],
    defaultDurationMs: 740,
    defaultDirection: 'right',
    defaultDistancePx: 0,
    defaultEasing: 'cinema-expo',
    overlayKind: 'ink-brush-underline',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: () => ({
      inactive: { opacity: 1, y: 0 },
      active: { opacity: 1, y: 0 },
    }),
  },

  'origami-card-unfold': {
    id: 'origami-card-unfold',
    name: '3D Architectural Card Unfold',
    tagline: 'Thẻ mở bản lề 3D quanh gáy trên/trái với bóng đổ đáp mềm xuống mặt nền',
    description:
      'Lấy cảm hứng nghệ thuật gấp giấy kiến trúc: mở nếp gấp 3D trong không gian perspective 1400px kèm bóng đổ lắng mượt tạo chiều sâu vật lý tinh tế.',
    durationLabel: '720ms · Origami 3D',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['card', 'math', 'svg-diagram', 'any'],
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    defaultDurationMs: 720,
    defaultDirection: 'down',
    defaultDistancePx: 0,
    defaultEasing: 'apple-quint',
    perspectivePx: 1400,
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const foldAngle = Math.round(74 * ctx.intensity);
      const isHorizontal = ctx.direction === 'left' || ctx.direction === 'right';

      if (isHorizontal) {
        return {
          inactive: {
            opacity: 0,
            rotateY: ctx.direction === 'left' ? foldAngle : -foldAngle,
            rotateX: 0,
            scale: 0.96,
            boxShadow: '0 28px 44px -18px rgba(15, 23, 42, 0.24)',
          },
          active: {
            opacity: 1,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            boxShadow: '0 0 0 0px rgba(15, 23, 42, 0)',
          },
          containerStyle: {
            transformStyle: 'preserve-3d',
            transformOrigin: ctx.direction === 'left' ? 'right center' : 'left center',
            backfaceVisibility: 'hidden',
          },
        };
      }

      return {
        inactive: {
          opacity: 0,
          rotateX: ctx.direction === 'up' ? foldAngle : -foldAngle,
          rotateY: 0,
          scale: 0.96,
          boxShadow: '0 28px 44px -18px rgba(15, 23, 42, 0.24)',
        },
        active: {
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          boxShadow: '0 0 0 0px rgba(15, 23, 42, 0)',
        },
        containerStyle: {
          transformStyle: 'preserve-3d',
          transformOrigin: ctx.direction === 'up' ? 'center bottom' : 'center top',
          backfaceVisibility: 'hidden',
        },
      };
    },
  },

  'magnetic-card-tilt-in': {
    id: 'magnetic-card-tilt-in',
    name: 'Spatial VisionOS Float-In',
    tagline: 'Lướt từ chiều sâu không gian kèm góc nghiêng phối cảnh 3D và viền bắt sáng',
    description:
      'Mang phong vị giao diện không gian Apple VisionOS: khối trượt nổi từ chiều sâu Z với độ nghiêng phối cảnh đa trục mượt mà rồi cân bằng sắc nét.',
    durationLabel: '680ms · Spatial 3D',
    phase: 'signature',
    origin: 'signature',
    targetKinds: ['card', 'svg-diagram', 'math', 'any'],
    recommendedStyles: ['obsidian-kinetic'],
    defaultDurationMs: 680,
    defaultDirection: 'up',
    defaultDistancePx: 24,
    defaultEasing: 'apple-quint',
    perspectivePx: 1300,
    overlayKind: 'magnetic-card-tilt-in',
    reducedMotionFallback: 'dissolve-in',
    resolveTargets: (ctx) => {
      const tiltX = Number((12 * ctx.intensity).toFixed(2));
      const tiltY = Number((-8 * ctx.intensity).toFixed(2));
      const liftY = Math.round(Math.max(14, ctx.distancePx) * ctx.intensity);
      return {
        inactive: {
          opacity: 0,
          y: liftY,
          scale: Number((1 - 0.08 * ctx.intensity).toFixed(3)),
          rotateX: tiltX,
          rotateY: tiltY,
        },
        active: {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
        },
        containerStyle: {
          transformStyle: 'preserve-3d',
          transformOrigin: 'center center',
        },
      };
    },
  },
};
