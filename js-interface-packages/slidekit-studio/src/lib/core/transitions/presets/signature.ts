import type { Variants } from 'motion/react';
import type { TransitionPreset } from '../types';

export type SignatureTransitionName =
  | 'iris-aperture'
  | 'zoom-blur'
  | 'glass-prism-refract'
  | 'editorial-slit-shutter'
  | 'liquid-ink-bloom'
  | 'kinetic-chromatic-warp'
  | 'blueprint-scanline'
  | 'parallax-depth-deck'
  | 'origami-fold';

export const SIGNATURE_TRANSITION_PRESETS: Record<SignatureTransitionName, TransitionPreset> = {
  'iris-aperture': {
    id: 'iris-aperture',
    name: 'Cinema Iris Aperture',
    tagline: 'Ống kính Leica · Mở khẩu độ tròn kèm viền phản quang quang học',
    description:
      'Mở khẩu độ hình tròn clip-path mượt mà từ tâm hoặc biên theo hướng điều hướng, đồng bộ vòng sáng quang học siêu mảnh mô phỏng lá khẩu ống kính điện ảnh.',
    durationLabel: '680ms · iris lens',
    category: 'signature',
    origin: 'signature',
    renderMode: 'split-panels',
    splitPanelKind: 'iris-aperture',
    defaultDurationMs: 680,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.68, ease: [0.16, 1, 0.3, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'zoom-blur': {
    id: 'zoom-blur',
    name: 'Optical Focus Pull',
    tagline: 'Đảo nét ống kính Anamorphic · Tiêu cự & trường ảnh động',
    description:
      'Chuyển đổi tiêu cự điện ảnh kết hợp phóng chiều sâu song song, làm mờ trường ảnh động (blur 12px) và tăng nhẹ độ tương phản quang học trước khi khóa nét sắc lẹm.',
    durationLabel: '540ms · anamorphic',
    category: 'signature',
    origin: 'signature',
    renderMode: 'concurrent',
    defaultDurationMs: 540,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['obsidian-kinetic'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: (direction: number) => ({
        opacity: 0,
        scale: direction >= 0 ? 0.9 : 1.09,
        filter: 'blur(12px) contrast(1.12) saturate(1.1)',
      }),
      center: {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px) contrast(1) saturate(1)',
      },
      exit: (direction: number) => ({
        opacity: 0,
        scale: direction >= 0 ? 1.08 : 0.92,
        filter: 'blur(12px) contrast(1.12) saturate(1.1)',
      }),
    },
    transition: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (ctx): Variants => {
      const blurPx = Math.round(12 * ctx.intensity);
      const contrastVal = Number((1 + 0.14 * ctx.intensity).toFixed(2));
      const saturateVal = Number((1 + 0.12 * ctx.intensity).toFixed(2));
      const deltaIn = 0.095 * ctx.intensity;
      const deltaOut = 0.075 * ctx.intensity;
      const forward = ctx.navDirection >= 0;
      return {
        enter: {
          opacity: 0,
          scale: Number((forward ? 1 - deltaIn : 1 + deltaIn).toFixed(3)),
          filter: `blur(${blurPx}px) contrast(${contrastVal}) saturate(${saturateVal})`,
        },
        center: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px) contrast(1) saturate(1)',
        },
        exit: {
          opacity: 0,
          scale: Number((forward ? 1 + deltaOut : 1 - deltaOut).toFixed(3)),
          filter: `blur(${blurPx}px) contrast(${contrastVal}) saturate(${saturateVal})`,
        },
      };
    },
  },

  'glass-prism-refract': {
    id: 'glass-prism-refract',
    name: 'Prismatic Glass Wipe',
    tagline: 'Apple Liquid Glass · Dải lăng kính mờ 14° tán sắc quang học',
    description:
      'Một dải kính quang học rộng 180px (backdrop-filter blur & saturate) nghiêng 14° với viền tán sắc cầu vồng tinh tế quét chéo qua sân khấu, mở ra trang mới sắc nét ngay phía sau.',
    durationLabel: '780ms · liquid glass',
    category: 'signature',
    origin: 'signature',
    renderMode: 'split-panels',
    splitPanelKind: 'glass-prism-refract',
    defaultDurationMs: 780,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'editorial-slit-shutter': {
    id: 'editorial-slit-shutter',
    name: 'Editorial Slit Shutter',
    tagline: 'Tạp chí Kiến trúc Thụy Sĩ · 5 cột mở so le theo tỷ lệ vàng',
    description:
      'Chia khung hình thành 5 cột kiến trúc mảnh ngăn cách bởi đường kẻ tóc 1px, mở rút so le theo nhịp tỷ lệ vàng (0–180ms) để lộ trang mới đầy tiết chế và chuẩn mực biên tập.',
    durationLabel: '760ms · 5-slit swiss',
    category: 'signature',
    origin: 'signature',
    renderMode: 'split-panels',
    splitPanelKind: 'editorial-slit-shutter',
    defaultDurationMs: 760,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: false,
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.76, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'liquid-ink-bloom': {
    id: 'liquid-ink-bloom',
    name: 'Organic Ink Bloom',
    tagline: 'Mực tàu trên giấy mỹ thuật · Mặt nạ loang hữu cơ SVG Turbulence',
    description:
      'Mặt nạ hữu cơ tạo từ bộ lọc SVG feTurbulence + feDisplacementMap giúp ranh giới chuyển trang loang tự nhiên như giọt mực trên giấy mỹ thuật, tự động gỡ bỏ filter ngay khi kết thúc.',
    durationLabel: '880ms · ink bloom',
    category: 'signature',
    origin: 'signature',
    renderMode: 'split-panels',
    splitPanelKind: 'liquid-ink-bloom',
    defaultDurationMs: 880,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['academic-editorial', 'obsidian-kinetic'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.88, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'kinetic-chromatic-warp': {
    id: 'kinetic-chromatic-warp',
    name: 'Chromatic Velocity Warp',
    tagline: 'Keynote Công nghệ · Xung gia tốc tách kênh màu RGB vi tế',
    description:
      'Trượt gia tốc ngang cực nhanh kèm xung tách nhẹ kênh quang phổ Cyan/Magenta ngay tại đỉnh vận tốc rồi lập tức hội tụ sắc nét vào khung hình mới không để lại bóng mờ.',
    durationLabel: '580ms · rgb warp',
    category: 'signature',
    origin: 'signature',
    renderMode: 'split-panels',
    splitPanelKind: 'kinetic-chromatic-warp',
    defaultDurationMs: 580,
    defaultDirection: 'left',
    defaultEasing: 'cinema-expo',
    incomingOnTop: true,
    recommendedStyles: ['obsidian-kinetic'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.58, ease: [0.16, 1, 0.3, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'blueprint-scanline': {
    id: 'blueprint-scanline',
    name: 'Blueprint Laser Scan',
    tagline: 'Máy quét CAD & Kỹ thuật · Tia laser vẽ trang mới theo lưới tọa độ',
    description:
      'Tia laser kỹ thuật sắc mảnh (#EA580C hoặc màu nhấn tùy chỉnh) kèm dải hào quang đuôi và thước tọa độ quét ngang qua sân khấu, vẽ trực tiếp trang mới ngay sau đường quét.',
    durationLabel: '740ms · cad laser',
    category: 'signature',
    origin: 'signature',
    renderMode: 'split-panels',
    splitPanelKind: 'blueprint-scanline',
    defaultDurationMs: 740,
    defaultDirection: 'right',
    defaultEasing: 'apple-quint',
    incomingOnTop: true,
    recommendedStyles: ['blueprint-studio', 'obsidian-kinetic'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ opacity: 1 }),
      center: { opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.74, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { opacity: 1 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    }),
  },

  'parallax-depth-deck': {
    id: 'parallax-depth-deck',
    name: 'Spatial Depth Stack',
    tagline: 'Apple VisionOS · Xếp tầng thẻ chiều sâu 3D đàn hồi',
    description:
      'Trang cũ lùi sâu xuống lớp dưới (scale 0.90, nghiêng nhẹ rotateX 6°) kèm màn đổ bóng mềm, trong khi trang mới trượt nổi lên chính diện với lực đàn hồi spring chắc tay.',
    durationLabel: '640ms · depth stack',
    category: 'signature',
    origin: 'signature',
    renderMode: 'concurrent-3d',
    defaultDurationMs: 640,
    defaultDirection: 'up',
    defaultEasing: 'spring-silky',
    perspectivePx: 1600,
    incomingOnTop: true,
    shading: { enterFrom: 0.08, exitTo: 0.34 },
    recommendedStyles: ['obsidian-kinetic', 'academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ y: '100%', scale: 0.96, opacity: 0.85, rotateX: 0 }),
      center: { y: '0%', x: '0%', scale: 1, opacity: 1, rotateX: 0, rotateY: 0 },
      exit: () => ({ y: '-5%', scale: 0.9, opacity: 0.4, rotateX: 6 }),
    },
    transition: { type: 'spring', stiffness: 215, damping: 27, mass: 1 },
    resolveVariants: (ctx): Variants => {
      const recedeScale = Number((1 - 0.1 * ctx.intensity).toFixed(3));
      const tilt = Number((6.5 * ctx.intensity).toFixed(1));
      const enterScale = Number((1 - 0.04 * ctx.intensity).toFixed(3));

      switch (ctx.axisDirection) {
        case 'up':
          return {
            enter: {
              y: '100%',
              x: '0%',
              scale: enterScale,
              rotateX: 0,
              rotateY: 0,
              opacity: 0.9,
              boxShadow: '0 -24px 64px rgba(5, 7, 11, 0.38)',
              transformOrigin: '50% 100%',
            },
            center: {
              y: '0%',
              x: '0%',
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              opacity: 1,
              boxShadow: '0 0 0 rgba(5, 7, 11, 0)',
              transformOrigin: '50% 50%',
            },
            exit: {
              y: '-5%',
              x: '0%',
              scale: recedeScale,
              rotateX: tilt,
              rotateY: 0,
              opacity: 0.42,
              transformOrigin: '50% 0%',
            },
          };
        case 'down':
          return {
            enter: {
              y: '-100%',
              x: '0%',
              scale: enterScale,
              rotateX: 0,
              rotateY: 0,
              opacity: 0.9,
              boxShadow: '0 24px 64px rgba(5, 7, 11, 0.38)',
              transformOrigin: '50% 0%',
            },
            center: {
              y: '0%',
              x: '0%',
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              opacity: 1,
              boxShadow: '0 0 0 rgba(5, 7, 11, 0)',
              transformOrigin: '50% 50%',
            },
            exit: {
              y: '5%',
              x: '0%',
              scale: recedeScale,
              rotateX: -tilt,
              rotateY: 0,
              opacity: 0.42,
              transformOrigin: '50% 100%',
            },
          };
        case 'left':
          return {
            enter: {
              x: '100%',
              y: '0%',
              scale: enterScale,
              rotateY: 0,
              rotateX: 0,
              opacity: 0.9,
              boxShadow: '-24px 0 64px rgba(5, 7, 11, 0.38)',
              transformOrigin: '100% 50%',
            },
            center: {
              x: '0%',
              y: '0%',
              scale: 1,
              rotateY: 0,
              rotateX: 0,
              opacity: 1,
              boxShadow: '0 0 0 rgba(5, 7, 11, 0)',
              transformOrigin: '50% 50%',
            },
            exit: {
              x: '-5%',
              y: '0%',
              scale: recedeScale,
              rotateY: -tilt,
              rotateX: 0,
              opacity: 0.42,
              transformOrigin: '0% 50%',
            },
          };
        case 'right':
          return {
            enter: {
              x: '-100%',
              y: '0%',
              scale: enterScale,
              rotateY: 0,
              rotateX: 0,
              opacity: 0.9,
              boxShadow: '24px 0 64px rgba(5, 7, 11, 0.38)',
              transformOrigin: '0% 50%',
            },
            center: {
              x: '0%',
              y: '0%',
              scale: 1,
              rotateY: 0,
              rotateX: 0,
              opacity: 1,
              boxShadow: '0 0 0 rgba(5, 7, 11, 0)',
              transformOrigin: '50% 50%',
            },
            exit: {
              x: '5%',
              y: '0%',
              scale: recedeScale,
              rotateY: tilt,
              rotateX: 0,
              opacity: 0.42,
              transformOrigin: '100% 50%',
            },
          };
      }
    },
  },

  'origami-fold': {
    id: 'origami-fold',
    name: 'Origami Accordion',
    tagline: 'Gấp giấy Kiến trúc · Nếp gấp zigzag 4 múi 3D có bóng khe gấp',
    description:
      'Trang cũ gấp gọn thành 4 múi giấy accordion 3D hình chữ V đối xứng về hai biên với đổ bóng sâu trong khe gấp kiến trúc, mở bung trang mới sắc nét ở chính diện.',
    durationLabel: '840ms · 3D origami',
    category: 'signature',
    origin: 'signature',
    renderMode: 'split-panels',
    splitPanelKind: 'origami-fold',
    defaultDurationMs: 840,
    defaultDirection: 'left',
    defaultEasing: 'apple-quint',
    perspectivePx: 1800,
    incomingOnTop: false,
    recommendedStyles: ['academic-editorial', 'blueprint-studio'],
    reducedMotionFallback: 'cross-dissolve',
    variants: {
      enter: () => ({ scale: 0.94, opacity: 0.7 }),
      center: { scale: 1, opacity: 1 },
      exit: () => ({ opacity: 0 }),
    },
    transition: { duration: 0.84, ease: [0.22, 1, 0.36, 1] },
    resolveVariants: (): Variants => ({
      enter: { scale: 0.94, opacity: 0.7 },
      center: { scale: 1, opacity: 1 },
      exit: { opacity: 0 },
    }),
  },
};
