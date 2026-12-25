import {
  evaluateTransitionEasing,
  type VideoTransitionEasing,
  type VideoTransitionKind,
} from '../../lib/video/navigation/transitions';

export type VideoTransitionCategory = 'subtle' | 'directional' | 'wipe-mask' | 'spatial';

export interface VideoTransitionPreset {
  id: VideoTransitionKind;
  label: string;
  labelVi: string;
  category: VideoTransitionCategory;
  defaultDurationInFrames: number;
  easing: VideoTransitionEasing;
  descriptionVi: string;
}

export const VIDEO_TRANSITION_CATEGORIES: ReadonlyArray<{
  id: 'all' | VideoTransitionCategory;
  label: string;
}> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'subtle', label: 'Tinh tế (Subtle)' },
  { id: 'directional', label: 'Trượt / Đẩy' },
  { id: 'wipe-mask', label: 'Che phủ / Mask' },
  { id: 'spatial', label: '3D / Chữ ký' },
];

export const VIDEO_TRANSITION_PRESETS: ReadonlyArray<VideoTransitionPreset> = [
  // Subtle (5)
  { id: 'fade', label: 'Fade', labelVi: 'Mờ dần', category: 'subtle', defaultDurationInFrames: 18, easing: 'ease-out', descriptionVi: 'Hiện dần theo opacity tuyến tính/mượt, an toàn cho mọi beat học thuật.' },
  { id: 'cross-dissolve', label: 'Cross Dissolve', labelVi: 'Hòa tan chéo', category: 'subtle', defaultDurationInFrames: 22, easing: 'ease-in-out', descriptionVi: 'Kết hợp opacity mềm và zoom siêu nhẹ tạo cảm giác điện ảnh.' },
  { id: 'blur-dissolve', label: 'Blur Dissolve', labelVi: 'Mờ nét quang học', category: 'subtle', defaultDurationInFrames: 24, easing: 'ease-out', descriptionVi: 'Chuyển từ out-of-focus về sắc nét, hợp với cảnh mở tiêu đề.' },
  { id: 'scale', label: 'Scale Pop', labelVi: 'Phóng nhẹ', category: 'subtle', defaultDurationInFrames: 20, easing: 'spring-soft', descriptionVi: 'Phóng từ 92% lên 100% kèm opacity mượt.' },
  { id: 'zoom-out', label: 'Zoom Out Reveal', labelVi: 'Thu nhỏ lộ cảnh', category: 'subtle', defaultDurationInFrames: 24, easing: 'ease-out', descriptionVi: 'Thu khung hình từ 118% về 100%, nhấn mạnh không gian toàn cảnh.' },
  // Directional (6)
  { id: 'slide-up', label: 'Slide Up', labelVi: 'Trượt lên', category: 'directional', defaultDurationInFrames: 18, easing: 'ease-out', descriptionVi: 'Trượt lên 24px kết hợp mờ dần, chuẩn mực cho text & card.' },
  { id: 'slide-down', label: 'Slide Down', labelVi: 'Trượt xuống', category: 'directional', defaultDurationInFrames: 18, easing: 'ease-out', descriptionVi: 'Trượt xuống từ trên, thích hợp cho banner và tiêu đề mục.' },
  { id: 'slide-left', label: 'Slide Left', labelVi: 'Trượt sang trái', category: 'directional', defaultDurationInFrames: 20, easing: 'snappy', descriptionVi: 'Vào khung từ bên phải theo nhịp đọc tự nhiên.' },
  { id: 'slide-right', label: 'Slide Right', labelVi: 'Trượt sang phải', category: 'directional', defaultDurationInFrames: 20, easing: 'snappy', descriptionVi: 'Vào khung từ bên trái, dùng cho quay lại hoặc đối chiếu.' },
  { id: 'push-left', label: 'Push Left', labelVi: 'Đẩy ngang', category: 'directional', defaultDurationInFrames: 22, easing: 'ease-in-out', descriptionVi: 'Đẩy toàn khung hình từ 100% biên phải vào tâm.' },
  { id: 'push-up', label: 'Push Up', labelVi: 'Đẩy dọc', category: 'directional', defaultDurationInFrames: 22, easing: 'ease-in-out', descriptionVi: 'Đẩy dọc như chuyển cuộn phim giữa hai scene liên tiếp.' },
  // Wipe / Mask (6)
  { id: 'wipe-left', label: 'Wipe Left', labelVi: 'Quét trái → phải', category: 'wipe-mask', defaultDurationInFrames: 20, easing: 'ease-in-out', descriptionVi: 'Mở mặt nạ theo chiều ngang từ trái sang phải.' },
  { id: 'wipe-right', label: 'Wipe Right', labelVi: 'Quét phải → trái', category: 'wipe-mask', defaultDurationInFrames: 20, easing: 'ease-in-out', descriptionVi: 'Mở mặt nạ theo chiều ngang từ phải sang trái.' },
  { id: 'wipe-up', label: 'Wipe Up', labelVi: 'Quét dưới → lên', category: 'wipe-mask', defaultDurationInFrames: 20, easing: 'ease-in-out', descriptionVi: 'Mở dần cảnh mới từ đáy khung hình lên đỉnh.' },
  { id: 'iris-circle', label: 'Iris Circle', labelVi: 'Mở tròn Iris', category: 'wipe-mask', defaultDurationInFrames: 24, easing: 'ease-out', descriptionVi: 'Lộ dần theo vòng tròn từ tâm khung hình.' },
  { id: 'split-vertical', label: 'Split Vertical', labelVi: 'Tách đôi dọc', category: 'wipe-mask', defaultDurationInFrames: 22, easing: 'snappy', descriptionVi: 'Mở rộng đối xứng từ trục dọc giữa sang hai biên.' },
  { id: 'curtain-open', label: 'Curtain Open', labelVi: 'Mở màn ngang', category: 'wipe-mask', defaultDurationInFrames: 22, easing: 'snappy', descriptionVi: 'Mở rộng đối xứng từ trục ngang giữa lên trên và xuống dưới.' },
  // Spatial / 3D (3)
  { id: 'flip-x', label: 'Flip 3D X', labelVi: 'Lật trục ngang', category: 'spatial', defaultDurationInFrames: 24, easing: 'spring-soft', descriptionVi: 'Lật thẻ 3D quanh trục X với perspective 900px.' },
  { id: 'flip-y', label: 'Flip 3D Y', labelVi: 'Lật trục dọc', category: 'spatial', defaultDurationInFrames: 24, easing: 'spring-soft', descriptionVi: 'Lật thẻ 3D quanh trục Y, hợp chuyển bước ví dụ.' },
  { id: 'prism-shift', label: 'Prism Shift', labelVi: 'Chuyển lăng kính', category: 'spatial', defaultDurationInFrames: 26, easing: 'ease-in-out', descriptionVi: 'Xoay nghiêng 3D nhẹ kết hợp dịch chuyển và khôi phục độ bão hòa.' },
];

export type VideoMotionPhase = 'entrance' | 'emphasis' | 'exit';
export type VideoMotionTarget = 'typography' | 'math' | 'cards' | 'svg-code' | 'scene';

export interface VideoMotionPreset {
  id: string;
  componentName: string;
  label: string;
  labelVi: string;
  phase: VideoMotionPhase;
  target: VideoMotionTarget;
  defaultDurationInFrames: number;
  easing: VideoTransitionEasing;
  descriptionVi: string;
  /** Pure preview CSS effect key handled by VideoAnimationsLab. */
  previewKind:
    | 'fade'
    | 'slide-up'
    | 'wipe'
    | 'scale-pop'
    | 'stagger'
    | 'masked-rise'
    | 'blur-focus'
    | 'arc'
    | 'flip-3d'
    | 'prism-split'
    | 'pulse'
    | 'stroke-draw'
    | 'morph'
    | 'choreo'
    | 'fade-out'
    | 'scale-out'
    | 'slide-out';
  jsxSnippet: string;
}

export const VIDEO_MOTION_PRESETS: ReadonlyArray<VideoMotionPreset> = [
  // 15 existing @lib/core/motion wrappers
  { id: 'core-fade', componentName: 'Fade', label: 'Fade', labelVi: 'Mờ dần (Core)', phase: 'entrance', target: 'scene', defaultDurationInFrames: 18, easing: 'ease-out', previewKind: 'fade', descriptionVi: 'Wrapper Fade gốc trong @lib/core/motion điều khiển opacity theo frame.', jsxSnippet: `import { Fade } from '@lib/core';\n\n<Fade startFrame={0} durationInFrames={18}>\n  <YourContent />\n</Fade>` },
  { id: 'core-spring-slide', componentName: 'SpringSlide', label: 'Spring Slide', labelVi: 'Trượt lò xo', phase: 'entrance', target: 'cards', defaultDurationInFrames: 24, easing: 'spring-soft', previewKind: 'slide-up', descriptionVi: 'Trượt vào khung với gia tốc lò xo tất định (SpringSlide).', jsxSnippet: `import { SpringSlide } from '@lib/core';\n\n<SpringSlide startFrame={0} direction="up">\n  <Card />\n</SpringSlide>` },
  { id: 'core-clip-wipe', componentName: 'ClipWipe', label: 'Clip Wipe', labelVi: 'Quét mặt nạ', phase: 'entrance', target: 'svg-code', defaultDurationInFrames: 22, easing: 'ease-in-out', previewKind: 'wipe', descriptionVi: 'Lộ nội dung bằng clip-path quét theo 4 hướng (ClipWipe).', jsxSnippet: `import { ClipWipe } from '@lib/core';\n\n<ClipWipe startFrame={0} direction="right" durationInFrames={22}>\n  <CodeBlock />\n</ClipWipe>` },
  { id: 'core-scale-pop', componentName: 'ScalePop', label: 'Scale Pop', labelVi: 'Bật phóng to', phase: 'entrance', target: 'cards', defaultDurationInFrames: 16, easing: 'spring-soft', previewKind: 'scale-pop', descriptionVi: 'Phóng bật nảy từ tâm giúp thu hút sự chú ý nhanh.', jsxSnippet: `import { ScalePop } from '@lib/core';\n\n<ScalePop startFrame={0}>\n  <Badge />\n</ScalePop>` },
  { id: 'core-stagger-group', componentName: 'StaggerGroup', label: 'Stagger Group', labelVi: 'Lệch nhịp nhóm', phase: 'entrance', target: 'cards', defaultDurationInFrames: 36, easing: 'ease-out', previewKind: 'stagger', descriptionVi: 'Hiển thị danh sách thẻ/item lệch nhịp đều đặn theo thứ tự.', jsxSnippet: `import { StaggerGroup } from '@lib/core';\n\n<StaggerGroup staggerFrames={6} effect="slide-up">\n  {items.map((it) => <Card key={it.id} />)}\n</StaggerGroup>` },
  { id: 'core-masked-rise', componentName: 'MaskedRise', label: 'Masked Rise', labelVi: 'Trồi sau mặt nạ', phase: 'entrance', target: 'typography', defaultDurationInFrames: 22, easing: 'snappy', previewKind: 'masked-rise', descriptionVi: 'Chữ hoặc công thức trồi lên sắc nét từ bên dưới đường cắt vô hình.', jsxSnippet: `import { MaskedRise } from '@lib/core';\n\n<MaskedRise startFrame={0} direction="up">\n  <h1>Tiêu đề bài giảng</h1>\n</MaskedRise>` },
  { id: 'core-blur-focus', componentName: 'BlurFocusReveal', label: 'Blur Focus Reveal', labelVi: 'Lấy nét quang học', phase: 'entrance', target: 'typography', defaultDurationInFrames: 24, easing: 'ease-out', previewKind: 'blur-focus', descriptionVi: 'Chuyển từ mờ nhòe sang rõ nét theo chiều sâu trường ảnh.', jsxSnippet: `import { BlurFocusReveal } from '@lib/core';\n\n<BlurFocusReveal startFrame={0} durationInFrames={24}>\n  <Headline />\n</BlurFocusReveal>` },
  { id: 'core-arc-motion', componentName: 'ArcMotion', label: 'Arc Motion', labelVi: 'Chuyển động cung', phase: 'entrance', target: 'svg-code', defaultDurationInFrames: 28, easing: 'ease-in-out', previewKind: 'arc', descriptionVi: 'Di chuyển đối tượng dọc theo quỹ đạo cong tự nhiên.', jsxSnippet: `import { ArcMotion } from '@lib/core';\n\n<ArcMotion startFrame={0} durationInFrames={28}>\n  <Node />\n</ArcMotion>` },
  { id: 'core-flip-3d', componentName: 'FlipCard3D', label: 'Flip Card 3D', labelVi: 'Lật thẻ 3D', phase: 'entrance', target: 'cards', defaultDurationInFrames: 26, easing: 'spring-soft', previewKind: 'flip-3d', descriptionVi: 'Lật mặt thẻ 3D mượt mà giữa đề bài và lời giải.', jsxSnippet: `import { FlipCard3D } from '@lib/core';\n\n<FlipCard3D startFrame={0} durationInFrames={26}>\n  <Card />\n</FlipCard3D>` },
  { id: 'core-prism-split', componentName: 'PrismSplitReveal', label: 'Prism Split Reveal', labelVi: 'Tách lăng kính', phase: 'entrance', target: 'math', defaultDurationInFrames: 26, easing: 'snappy', previewKind: 'prism-split', descriptionVi: 'Tách đôi ánh sáng/mặt nạ tạo điểm nhấn công thức trọng tâm.', jsxSnippet: `import { PrismSplitReveal } from '@lib/core';\n\n<PrismSplitReveal startFrame={0}>\n  <Formula />\n</PrismSplitReveal>` },
  { id: 'core-emphasis-impulse', componentName: 'EmphasisImpulse', label: 'Emphasis Impulse', labelVi: 'Nhịp nhấn mạnh', phase: 'emphasis', target: 'math', defaultDurationInFrames: 20, easing: 'spring-soft', previewKind: 'pulse', descriptionVi: 'Xung nhịp phóng nhẹ/nhấn sáng tại thời điểm giải thích trọng tâm.', jsxSnippet: `import { EmphasisImpulse } from '@lib/core';\n\n<EmphasisImpulse startFrame={30} type="pulse">\n  <KeyTerm />\n</EmphasisImpulse>` },
  { id: 'core-svg-motion-group', componentName: 'SvgMotionGroup', label: 'SVG Motion Group', labelVi: 'Nhóm vector SVG', phase: 'entrance', target: 'svg-code', defaultDurationInFrames: 24, easing: 'ease-out', previewKind: 'stagger', descriptionVi: 'Điều phối đồng bộ vị trí, tỉ lệ và xoay cho cụm phần tử SVG.', jsxSnippet: `import { SvgMotionGroup } from '@lib/core';\n\n<SvgMotionGroup startFrame={0}>\n  <circle cx={40} cy={40} r={16} />\n</SvgMotionGroup>` },
  { id: 'core-stroke-draw', componentName: 'StrokeDraw', label: 'Stroke Draw', labelVi: 'Vẽ nét SVG', phase: 'entrance', target: 'svg-code', defaultDurationInFrames: 30, easing: 'ease-in-out', previewKind: 'stroke-draw', descriptionVi: 'Tự động vẽ nét đường cong/đồ thị theo strokeDashoffset tất định.', jsxSnippet: `import { StrokeDraw } from '@lib/core';\n\n<StrokeDraw startFrame={0} durationInFrames={30}>\n  {(p) => <path strokeDashoffset={1 - p.progress} />}\n</StrokeDraw>` },
  { id: 'core-morph-container', componentName: 'MorphContainer', label: 'Morph Container', labelVi: 'Biến hình khung', phase: 'emphasis', target: 'scene', defaultDurationInFrames: 28, easing: 'ease-in-out', previewKind: 'morph', descriptionVi: 'Biến đổi mượt vị trí, kích thước và bo góc của cùng một khối.', jsxSnippet: `import { MorphContainer } from '@lib/core';\n\n<MorphContainer from={stateA} to={stateB} startFrame={0}>\n  <Panel />\n</MorphContainer>` },
  { id: 'core-choreography', componentName: 'MotionChoreography', label: 'Motion Choreography', labelVi: 'Điều phối nhiều nhịp', phase: 'emphasis', target: 'scene', defaultDurationInFrames: 45, easing: 'ease-out', previewKind: 'choreo', descriptionVi: 'Kịch bản xếp chồng nhiều MotionBeat nối tiếp nhau trên cùng timeline.', jsxSnippet: `import { MotionChoreography, MotionBeat } from '@lib/core';\n\n<MotionChoreography>\n  <MotionBeat start={0} duration={20}><Title /></MotionBeat>\n  <MotionBeat start={15} duration={25}><Body /></MotionBeat>\n</MotionChoreography>` },
  // 6 curated phase presets (including Exit phase coverage)
  { id: 'preset-headline-rise', componentName: 'MaskedRise', label: 'Headline Mask Rise', labelVi: 'Tiêu đề trồi sắc nét', phase: 'entrance', target: 'typography', defaultDurationInFrames: 18, easing: 'snappy', previewKind: 'masked-rise', descriptionVi: 'Preset nhịp nhanh cho tiêu đề 1–2 dòng trên video 9:16/16:9.', jsxSnippet: `<MaskedRise startFrame={0} durationInFrames={18}>\n  <h2>Điểm mấu chốt</h2>\n</MaskedRise>` },
  { id: 'preset-formula-focus', componentName: 'BlurFocusReveal', label: 'Formula Focus Lock', labelVi: 'Khóa nét công thức', phase: 'entrance', target: 'math', defaultDurationInFrames: 24, easing: 'ease-out', previewKind: 'blur-focus', descriptionVi: 'Lấy nét êm dịu riêng cho phương trình toán/lý/hóa trọng tâm.', jsxSnippet: `<BlurFocusReveal startFrame={6} durationInFrames={24}>\n  <MathFormula />\n</BlurFocusReveal>` },
  { id: 'preset-callout-pulse', componentName: 'EmphasisImpulse', label: 'Callout Attention Pulse', labelVi: 'Nháy nhấn lưu ý', phase: 'emphasis', target: 'cards', defaultDurationInFrames: 22, easing: 'spring-soft', previewKind: 'pulse', descriptionVi: 'Tạo nhịp nhấn ngắn nhắc người xem chú ý vào kết luận.', jsxSnippet: `<EmphasisImpulse startFrame={45} type="pulse">\n  <VideoCallout>Kết luận</VideoCallout>\n</EmphasisImpulse>` },
  { id: 'preset-exit-fade', componentName: 'VideoTransitionTrack', label: 'Clean Fade Out', labelVi: 'Mờ dần kết thúc', phase: 'exit', target: 'scene', defaultDurationInFrames: 16, easing: 'ease-in-out', previewKind: 'fade-out', descriptionVi: 'Thoát cảnh mềm mại trước khi chuyển sang beat tiếp theo.', jsxSnippet: `<VideoTransitionTrack kind="fade" progress={1 - exitT}>\n  <SceneBody />\n</VideoTransitionTrack>` },
  { id: 'preset-exit-scale', componentName: 'VideoTransitionTrack', label: 'Recede Scale Out', labelVi: 'Thu lùi thoát cảnh', phase: 'exit', target: 'cards', defaultDurationInFrames: 18, easing: 'ease-out', previewKind: 'scale-out', descriptionVi: 'Thu nhẹ về 92% kèm giảm opacity khi rời màn hình.', jsxSnippet: `<VideoTransitionTrack kind="scale" progress={1 - exitT}>\n  <Card />\n</VideoTransitionTrack>` },
  { id: 'preset-exit-slide', componentName: 'VideoTransitionTrack', label: 'Drift Exit Down', labelVi: 'Trượt xuống rời cảnh', phase: 'exit', target: 'typography', defaultDurationInFrames: 18, easing: 'ease-in-out', previewKind: 'slide-out', descriptionVi: 'Hạ nhẹ xuống dưới để nhường sân khấu cho nội dung mới.', jsxSnippet: `<VideoTransitionTrack kind="slide-up" progress={1 - exitT}>\n  <Caption />\n</VideoTransitionTrack>` },
];

/**
 * Generates an SVG path string inside viewBox 0 0 120 60 visualizing the given easing curve.
 */
export function buildEasingCurvePath(easing: VideoTransitionEasing): string {
  const steps = 28;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const yNorm = evaluateTransitionEasing(easing, t);
    const x = 10 + t * 100;
    const y = 50 - yNorm * 38;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}
