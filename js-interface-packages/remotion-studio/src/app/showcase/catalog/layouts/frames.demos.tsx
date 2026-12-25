import React from 'react';
import {
  useVideoTheme,
  useSafeVideoConfig,
} from '@lib/core';
import {Latex} from '@lib/primitives';
import {
  VideoStageLayout,
  VideoStepBadge,
} from '@lib/video';
import {
  SplitFrame,
  VideoFrame,
  BentoGridFrame,
  ComparisonFrame,
  FocusInsetFrame,
} from '@lib/general';
import {
  CalcCoordinatePlane,
  CalcShadedArea,
  CalcAnimatedCurve,
} from '@lib/math';

export const SplitFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <SplitFrame
        ratio={[1.2,
  1]}
        respectSafeArea={isPortrait}
        divider="gradient"
        paneSurface="glass"
        verticalAlign="stretch"
        animatePanes
        staggerFrames={8}
        header={
          <div style={{display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'}}>
            <VideoStepBadge step={1} label="Khung chia ngăn SplitFrame v2" />
            <span style={{fontSize: 22,
  color: theme.colors.textMuted}}>
              {isPortrait ? 'Xếp dọc 9:16 (intrinsic)' : 'Chia đôi ngang 16:9'}
            </span>
          </div>
        }
        left={
          <div
            style={{
              width: '100%',
  height: isPortrait ? 320 : 380,
  borderRadius: theme.layout.radiusMd,
  border: `${theme.layout.strokeThin}px solid ${theme.colors.border}`,
  backgroundColor: theme.colors.surfaceElevated,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
  gap: 12,
  fontSize: 32,
  fontWeight: 700,
  color: theme.colors.accent,
  }}
          >
            <span>Visual Pane (ratio 1.2)</span>
            <Latex latex="y = x^2 \implies \int_0^2 x^2\,
  dx = \frac{8}{3}" fontSize={28} />
          </div>
        }
        right={
          <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16}}>
            <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
              Adaptive SplitFrame v2
            </div>
            <div style={{fontSize: 26,
  color: theme.colors.textSecondary,
  lineHeight: theme.typography.lineHeights.body}}>
              Hỗ trợ header/footer,
  đường chia gradient,
  bề mặt glass/card,
  swapOnPortrait và tự co ôm chiều cao nội dung trên 9:16.
            </div>
          </div>
        }
      />
    </VideoStageLayout>
  );
};

export const SlideFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <VideoFrame
        kicker="PHẦN 2 · GIẢI TÍCH HÀM SỐ"
        title={
          <span>
            Định lý Cơ bản của Giải tích <Latex latex="\int_a^b f(x)\,
  dx" fontSize={isPortrait ? 32 : 42} />
          </span>
        }
        subtitle="Master presentation container kết hợp CompositeBackdrop, VideoSafeAreaBox và progress bar"
        step={2}
        slideNumber={2}
        totalSlides={6}
        showProgressBar
        backdropPreset="topographic-zen"
        backdropQuietCenter="strong"
        footerLeft="Khóa học Toán 12 · Chương Nguyên hàm & Tích phân"
        footerRight="30 fps · Studio Layout"
      >
        <div
          style={{
            flex: 1,
  display: 'flex',
  flexDirection: isPortrait ? 'column' : 'row',
  gap: isPortrait ? 20 : 32,
  alignItems: 'stretch',
  justifyContent: 'center',
  minHeight: 0,
  }}
        >
          <div
            style={{
              flex: isPortrait ? '0 0 auto' : 1.2,
  borderRadius: theme.layout.radiusLg,
  border: `1px solid ${theme.colors.border}`,
  backgroundColor: theme.colors.surfaceOverlay,
  padding: 32,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 14,
  }}
          >
            <span style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.accent}}>
              CÔNG THỨC NEWTON – LEIBNIZ
            </span>
            <Latex latex="\int_a^b f(x)\,
  dx = F(b) - F(a)" fontSize={isPortrait ? 36 : 48} />
          </div>
          <div
            style={{
              flex: isPortrait ? '0 0 auto' : 1,
  borderRadius: theme.layout.radiusLg,
  border: `1px solid ${theme.colors.borderSubtle}`,
  backgroundColor: theme.colors.surfaceElevated,
  padding: 32,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 12,
  fontSize: isPortrait ? 22 : 26,
  color: theme.colors.textSecondary,
  lineHeight: theme.typography.lineHeights.body,
  }}
          >
            <strong style={{color: theme.colors.textPrimary}}>Tự động lo trọn bộ khung slide:</strong>
            <span>• Header có VideoStepBadge,
  kicker,
  tiêu đề và bộ đếm 02 / 06</span>
            <span>• VideoSafeAreaBox bảo vệ lề trên 16:9 và 9:16</span>
            <span>• Thanh tiến độ ở đáy khớp slideNumber / totalSlides</span>
          </div>
        </div>
      </VideoFrame>
    </VideoStageLayout>
  );
};

export const BentoGridFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <VideoFrame
        kicker="TỔNG HỢP KIẾN THỨC"
        title="Các hằng đẳng thức & Đạo hàm Trọng tâm"
        slideNumber={4}
        totalSlides={6}
        showProgressBar
      >
        <BentoGridFrame
          columns={3}
          portraitColumns={1}
          defaultSurface="glass"
          animateItems
          staggerFrames={6}
          items={[
            {
              id: 'bento-main',
  colSpan: 2,
  eyebrow: 'ĐỊNH LÝ CHÍNH',
  title: 'Tổng Riemann giới hạn',
  accentColor: theme.colors.accent,
  content: (
                <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 12}}>
                  <Latex
                    latex="\lim_{n \to \infty} \sum_{i=1}^n f(x_i^*)\,
  \Delta x = \int_a^b f(x)\,
  dx"
                    fontSize={isPortrait ? 28 : 40}
                  />
                  <span style={{fontSize: 22,
  color: theme.colors.textSecondary}}>
                    Chiếm colSpan = 2 trên màn hình ngang,
  tự thu về 1 cột trên 9:16.
                  </span>
                </div>
              ),
  footer: 'Định nghĩa giải tích cổ điển',
  },
  {
              id: 'bento-power',
  eyebrow: 'LŨY THỪA',
  title: 'Hàm đa thức',
  accentColor: theme.colors.success,
  surface: 'card',
  content: <Latex latex="\int x^n\,
  dx = \frac{x^{n+1}}{n+1} + C" fontSize={30} />, footer: 'Điều kiện: n ≠ -1', }, {
              id: 'bento-exp',
  eyebrow: 'MŨ TỰ NHIÊN',
  title: 'Bất biến đạo hàm',
  accentColor: theme.colors.warning,
  surface: 'muted',
  content: <Latex latex="\int e^x\,
  dx = e^x + C" fontSize={30} />, }, {
              id: 'bento-trig',
  eyebrow: 'LƯỢNG GIÁC',
  title: 'Dao động điều hòa',
  accentColor: theme.colors.danger,
  surface: 'outline',
  content: <Latex latex="\int \sin x\,
  dx = -\cos x + C" fontSize={28} />, }, {
              id: 'bento-area',
  eyebrow: 'ỨNG DỤNG',
  title: 'Thể tích tròn xoay',
  content: <Latex latex="V = \pi \int_a^b [f(x)]^2\,
  dx" fontSize={28} />, }, ]}
        />
      </VideoFrame>
    </VideoStageLayout>
  );
};

export const ComparisonFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <VideoFrame
        kicker="SO SÁNH PHƯƠNG PHÁP GIẢI"
        title="Tìm Diện tích Giới hạn bởi Hai Đường cong"
        slideNumber={5}
        totalSlides={6}
        showProgressBar
      >
        <ComparisonFrame
          connector="vs"
          surface="glass"
          animateColumns
          staggerFrames={10}
          columns={[
            {
              id: 'method-classic',
  badge: 'CÁCH 1 · HÌNH HỌC CỔ ĐIỂN',
  title: 'Chia nhỏ Tam giác & Hình thang',
  tone: 'warning',
  content: (
                <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
                  <Latex latex="S \approx \sum_{i=1}^n f(x_i^*)\,
  \Delta x" fontSize={isPortrait ? 26 : 34} />
                  <span style={{fontSize: isPortrait ? 20 : 24,
  color: theme.colors.textSecondary,
  lineHeight: theme.typography.lineHeights.body}}>
                    Cần dựng đường phụ và chỉ xấp xỉ được với đường cong phi tuyến.
                  </span>
                </div>
              ),
  summary: 'Phức tạp khi đường biên cong bậc cao',
  },
  {
              id: 'method-calculus',
  badge: 'CÁCH 2 · TÍCH PHÂN XÁC ĐỊNH',
  title: 'Áp dụng Newton – Leibniz',
  tone: 'positive',
  content: (
                <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
                  <Latex latex="S = \int_a^b \big|f(x) - g(x)\big|\,
  dx" fontSize={isPortrait ? 26 : 34} />
                  <span style={{fontSize: isPortrait ? 20 : 24,
  color: theme.colors.textSecondary,
  lineHeight: theme.typography.lineHeights.body}}>
                    Tính chính xác tuyệt đối chỉ qua hai giá trị nguyên hàm tại cận.
                  </span>
                </div>
              ),
  summary: 'Tối ưu · Chính xác · Mở rộng lên 3D',
  },
  ]}
        />
      </VideoFrame>
    </VideoStageLayout>
  );
};

export const FocusInsetFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <FocusInsetFrame
        mode={isPortrait ? 'marginalia' : 'pip'}
        pipCorner="bottom-right"
        pipWidthPct={32}
        insetSurface="glass"
        insetTitle="Công thức Trọng tâm"
        respectSafeArea
        primary={
          <div
            style={{
              width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: isPortrait ? 12 : 36,
  boxSizing: 'border-box',
  }}
          >
            <CalcCoordinatePlane
              xDomain={[-0.4,
  2.5]}
              yDomain={[-0.4,
  4.6]}
              width={isPortrait ? 920 : 1480}
              height={isPortrait ? 640 : 880}
            >
              <CalcShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={16} durationFrames={32} />
              <CalcAnimatedCurve
                fn={(x) => x * x}
                fromX={-0.3}
                toX={2.3}
                delayFrames={4}
                durationFrames={28}
                label="f(x) = x^2"
                labelOffset={{x: -20,
  y: -24}}
              />
            </CalcCoordinatePlane>
          </div>
        }
        inset={
          <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 12}}>
            <Latex latex="\int_0^2 x^2\,
  dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}" fontSize={isPortrait ? 28 : 30} />
            <span style={{fontSize: isPortrait ? 20 : 22,
  color: theme.colors.textSecondary,
  lineHeight: 1.4}}>
              Chế độ PiP giữ đồ thị 100% sân khấu và neo góc tôn trọng safeInsets; chuyển sang marginalia gọn trên 9:16.
            </span>
          </div>
        }
      />
    </VideoStageLayout>
  );
};
