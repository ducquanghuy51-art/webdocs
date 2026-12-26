import React from 'react';
import {useSafeVideoConfig} from '@lib/core';
import {
  VideoTitleCard,
  Latex,
  VideoSectionHeader,
  VideoFloatingNotice,
  VideoSpeechBubble,
  VideoTopicPillBar,
  VideoCallout,
  type VideoCalloutProps,
} from '@lib/primitives';
import {VideoSafeAreaBox, VideoStageLayout} from '@lib/video';

export const VideoTitleCardDemo: React.FC = () => (
  <VideoStageLayout safeArea="broadcast-title">
    <VideoTitleCard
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
      subtitle="Trực quan hóa diện tích hình thang cong bằng tổng Riemann & VideoSurfaceCard"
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
    <VideoSectionHeader
      badge="01"
      eyebrow="Khảo sát hàm số"
      title="Tính đơn điệu và cực trị"
      subtitle="Xác định khoảng đồng biến, nghịch biến qua dấu của đạo hàm bậc nhất."
    />
  </VideoStageLayout>
);

export const VideoFloatingNoticeDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{position: 'relative', width: '100%', height: '100%'}}>
      <VideoFloatingNotice
        tone="success"
        title="Mẹo giải nhanh"
        message="Ưu tiên đạo hàm tử số trước khi quy đồng."
        position="top-right"
        delayFrames={4}
        holdFrames={70}
      />
    </div>
  </VideoStageLayout>
);

export const VideoSpeechBubbleDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', gap: 36, alignItems: 'center'}}>
      <VideoSpeechBubble speaker="Giảng viên" tail="bottom">
        Chú ý hệ số $a &gt; 0$ nên bề lõm parabol hướng lên trên!
      </VideoSpeechBubble>
      <VideoSpeechBubble speaker="Gợi ý" tail="left" delayFrames={12}>
        Thử thay $x = 0$ để tìm tung độ giao điểm với trục $Oy$.
      </VideoSpeechBubble>
    </div>
  </VideoStageLayout>
);

export const VideoTopicPillBarDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <VideoTopicPillBar
      items={[
        {label: 'Giải tích 12'},
        {label: 'Chương I · Đạo hàm'},
        {label: 'Bài 2: Cực trị', highlighted: true},
      ]}
      metaBadge="THPT · 10 phút"
    />
  </VideoStageLayout>
);

const CALLOUTS: readonly Pick<VideoCalloutProps, 'tone' | 'title' | 'children'>[] = [
  {
    tone: 'info',
    title: 'Định nghĩa',
    children:
      'Hàm số $f$ đồng biến trên $K$ nếu với mọi $x_1, x_2 \\in K$ mà $x_1 < x_2$ thì $f(x_1) < f(x_2)$.',
  },
  {tone: 'neutral', children: '$K$ là một khoảng, một đoạn hoặc một nửa khoảng.'},
  {
    tone: 'success',
    title: 'Cần nhớ',
    children: "Nếu $f'(x) > 0$ với mọi $x \\in K$ thì $f$ đồng biến trên $K$.",
  },
  {
    tone: 'warning',
    title: 'Lưu ý',
    children: "Nếu $f'(x) \\ge 0$ và chỉ bằng 0 tại hữu hạn điểm của $K$ thì $f$ vẫn đồng biến trên $K$.",
  },
  {
    tone: 'danger',
    title: 'Sai lầm thường gặp',
    children:
      'Hàm số $y = \\frac{1}{x}$ nghịch biến trên từng khoảng xác định, không phải trên cả tập xác định.',
  },
];

export const VideoCalloutDemo: React.FC = () => {
  const {width, height} = useSafeVideoConfig();
  const unit = Math.min(width, height) / 1080;
  return (
    <VideoStageLayout safeArea={height / width > 1.5 ? 'social-vertical' : 'broadcast-title'}>
      <VideoSafeAreaBox justify="center">
        <div style={{display: 'grid', gap: Math.round(36 * unit), width: '100%', maxWidth: 1240}}>
          {CALLOUTS.map((props, index) => (
            <VideoCallout key={props.tone} {...props} delayFrames={index * 12} />
          ))}
        </div>
      </VideoSafeAreaBox>
    </VideoStageLayout>
  );
};
