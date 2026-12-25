import React from 'react';
import {useVideoTheme} from '@lib/core';
import {
  TitleCard,
  Latex,
  SectionHeader,
  FloatingNotice,
  SpeechBubble,
  TopicPillBar,
  CalloutBox,
} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const TitleCardDemo: React.FC = () => (
  <VideoStageLayout safeArea="broadcast-title">
    <TitleCard
      variant="glass-card"
      motionPreset="masked-rise"
      backdropPreset="studio-aurora"
      backdropQuietCenter="strong"
      eyebrow="CHƯƠNG 01 · GIẢI TÍCH HIỆN ĐẠI"
      title={
        <span>
          Tích phân xác định <Latex latex="\int_a^b f(x)\,
  dx" fontSize={72} />
        </span>
      }
      subtitle="Trực quan hóa diện tích hình thang cong bằng tổng Riemann & GlassSurface"
      meta="30 fps · Hỗ trợ đa tỷ lệ 16:9 / 9:16"
      showAccentRule
      fadeInFrames={18}
      outFrames={12}
      totalFrames={90}
    />
  </VideoStageLayout>
);

export const SectionHeaderDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <SectionHeader
      stepBadge="01"
      kicker="Khảo sát hàm số"
      title="Tính đơn điệu và cực trị"
      subtitle="Xác định khoảng đồng biến, nghịch biến qua dấu của đạo hàm bậc nhất."
    />
  </VideoStageLayout>
);

export const FloatingNoticeDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{position: 'relative', width: '100%', height: '100%'}}>
      <FloatingNotice
        tone="tip"
        title="Mẹo giải nhanh"
        message="Ưu tiên đạo hàm tử số trước khi quy đồng."
        position="top-right"
        delayFrames={4}
        holdFrames={70}
      />
    </div>
  </VideoStageLayout>
);

export const SpeechBubbleDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', gap: 36, alignItems: 'center'}}>
      <SpeechBubble speaker="Giảng viên" tail="bottom">
        Chú ý hệ số $a &gt; 0$ nên bề lõm parabol hướng lên trên!
      </SpeechBubble>
      <SpeechBubble speaker="Gợi ý" tail="left" delayFrames={12}>
        Thử thay $x = 0$ để tìm tung độ giao điểm với trục $Oy$.
      </SpeechBubble>
    </div>
  </VideoStageLayout>
);

export const TopicPillBarDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <TopicPillBar
      items={[
        {label: 'Giải tích 12'},
        {label: 'Chương I · Đạo hàm'},
        {label: 'Bài 2: Cực trị', highlighted: true},
      ]}
      metaBadge="THPT · 10 phút"
    />
  </VideoStageLayout>
);

export const CalloutBoxDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={140}>
      <CalloutBox label="Key Definition" delayFrames={8} width={960}>
        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 10,
  flexWrap: 'wrap'}}>
          <span>The definite integral</span>
          <Latex latex="\int_a^b f(x)\,
  dx" fontSize={32} color={theme.colors.accent} />
          <span>measures the signed area bounded by the curve on</span>
          <Latex latex="[a, b]" fontSize={32} color={theme.colors.accent} />
          <span>.</span>
        </div>
      </CalloutBox>
    </VideoStageLayout>
  );
};
