import React from 'react';
import {useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {
  BentoGridFrame,
  ComparisonFrame,
  FocusInsetFrame,
  SplitFrame,
  VideoFrame,
  computeStageType,
} from '@lib/general';
import {CalcAnimatedCurve, CalcCoordinatePlane, CalcShadedArea} from '@lib/math';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

/** Cỡ chữ của khổ hình đang xem, và vùng an toàn ứng với khổ đó. */
function useDemoStage() {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const isPortrait = height > width * 1.05;
  const isWide = width > height * 1.05;
  const type = computeStageType(width, height, theme.textSizes);
  return {
    isPortrait,
    isWide,
    type,
    /** Công thức trong một ô: vừa bề rộng ô ở khổ hẹp. */
    formulaSize: isWide ? type.title : isPortrait ? type.subtitle : Math.round(type.body * 0.95),
    safeArea: isPortrait && height / width > 1.5 ? 'social-vertical' : 'broadcast-action',
  } as const;
}

/** Diện tích dưới parabol y = x² trên đoạn [0; 2], bằng 8/3. */
const ParabolaArea: React.FC<{width: number; height: number}> = ({width, height}) => (
  <CalcCoordinatePlane xDomain={[-0.4, 2.5]} yDomain={[-0.4, 4.6]} width={width} height={height}>
    <CalcShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={20} durationFrames={28} />
    <CalcAnimatedCurve
      fn={(x) => x * x}
      fromX={-0.3}
      toX={2}
      delayFrames={4}
      durationFrames={24}
      label="y = x^2"
      labelOffset={{x: -72, y: -8}}
    />
  </CalcCoordinatePlane>
);

export const SplitFrameDemo: React.FC = () => {
  const {isPortrait, isWide, formulaSize, safeArea} = useDemoStage();
  return (
    <VideoStageLayout safeArea={safeArea}>
      <SplitFrame
        ratio={[1.3, 1]}
        divider="hairline"
        animate
        header="Diện tích dưới đường cong"
        primary={<ParabolaArea width={isWide ? 880 : isPortrait ? 760 : 460} height={isWide ? 600 : 480} />}
        secondary={
          <div style={{display: 'grid', gap: 24}}>
            <p style={{margin: 0}}>
              Tích phân xác định đo phần diện tích giữa đồ thị và trục hoành.
            </p>
            <Latex latex="\int_0^2 x^2\,dx = \frac{8}{3}" mathStyle="display" fontSize={formulaSize} />
          </div>
        }
      />
    </VideoStageLayout>
  );
};

export const VideoFrameDemo: React.FC = () => {
  const {isWide, type, safeArea} = useDemoStage();
  return (
    <VideoStageLayout safeArea={safeArea}>
      <VideoFrame
        header="Định lý cơ bản của giải tích"
        footer="Toán 12, chương Nguyên hàm và tích phân"
        step={2}
        slideNumber={2}
        totalSlides={6}
        backdropPreset="topographic-zen"
        backdropQuietCenter="strong"
        contentAlign="center"
      >
        <Latex
          latex="\int_a^b f(x)\,dx = F(b) - F(a)"
          mathStyle="display"
          fontSize={isWide ? type.display : Math.round(type.title * 0.76)}
        />
        <p style={{margin: `${type.body}px 0 0`, textAlign: 'center', textWrap: 'balance'}}>
          {'F là một nguyên hàm của hàm số f liên tục trên đoạn\u00a0[a;\u00a0b].'}
        </p>
      </VideoFrame>
    </VideoStageLayout>
  );
};

export const BentoGridFrameDemo: React.FC = () => {
  const {formulaSize, safeArea} = useDemoStage();
  const formula = (latex: string) => <Latex latex={latex} fontSize={formulaSize} />;
  return (
    <VideoStageLayout safeArea={safeArea}>
      <BentoGridFrame
        header="Bốn nguyên hàm cần nhớ"
        columns={2}
        items={[
          {
            id: 'power',
            title: 'Lũy thừa',
            content: formula('\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C'),
            footer: 'Với n khác −1',
          },
          {id: 'exp', title: 'Hàm mũ', content: formula('\\int e^x\\,dx = e^x + C')},
          {id: 'sin', title: 'Hàm sin', content: formula('\\int \\sin x\\,dx = -\\cos x + C')},
          {
            id: 'inverse',
            title: 'Nghịch đảo',
            content: formula('\\int \\frac{dx}{x} = \\ln|x| + C'),
            footer: 'Với x khác 0',
          },
        ]}
      />
    </VideoStageLayout>
  );
};

export const ComparisonFrameDemo: React.FC = () => {
  const {formulaSize, safeArea} = useDemoStage();
  return (
    <VideoStageLayout safeArea={safeArea}>
      <ComparisonFrame
        header="Hai cách tính diện tích"
        left={{
          badge: 'Gần đúng',
          tone: 'warning',
          title: 'Chia thành hình chữ nhật',
          content: <Latex latex="S \approx \sum_{i=1}^{n} f(x_i)\,\Delta x" fontSize={formulaSize} />,
          summary: 'Sai số giảm khi n tăng',
        }}
        right={{
          badge: 'Chính xác',
          tone: 'success',
          title: 'Dùng nguyên hàm',
          content: <Latex latex="S = F(b) - F(a)" fontSize={formulaSize} />,
          summary: 'Chỉ cần hai giá trị của F',
        }}
        verdict="Khi tìm được nguyên hàm, hãy dùng cách thứ hai."
      />
    </VideoStageLayout>
  );
};

export const FocusInsetFrameDemo: React.FC = () => {
  const {isWide, type, safeArea} = useDemoStage();
  return (
    <VideoStageLayout safeArea={safeArea}>
      <FocusInsetFrame
        mode={isWide ? 'pip' : 'marginalia'}
        pipCorner="top-left"
        pipWidthPct={26}
        asideTitle="Diện tích phần tô màu"
        focus={
          <div style={{paddingLeft: isWide ? 480 : 0}}>
            <ParabolaArea width={isWide ? 1280 : 620} height={isWide ? 880 : 600} />
          </div>
        }
        aside={<Latex latex="\int_0^2 x^2\,dx = \frac{8}{3}" fontSize={type.subtitle} />}
      />
    </VideoStageLayout>
  );
};
