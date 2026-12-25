import React from 'react';
import {useSafeVideoConfig} from '@lib/core';
import {
  VideoConnectorAnnotation,
  VideoCycleRadialDiagram,
  VideoHierarchyTreeGraph,
  VideoMatrixQuadrant2x2,
  VideoProcessChevronFlow,
  VideoTimelineRail,
  VideoVennOverlapDiagram,
} from '@lib/primitives';
import {VideoSafeAreaBox, VideoStageLayout} from '@lib/video';

const Stage: React.FC<{children: React.ReactNode}> = ({children}) => {
  const {width, height} = useSafeVideoConfig();
  return (
    <VideoStageLayout safeArea={height / width > 1.5 ? 'social-vertical' : 'broadcast-title'}>
      <VideoSafeAreaBox justify="center">{children}</VideoSafeAreaBox>
    </VideoStageLayout>
  );
};

export const TimelineRailDemo: React.FC = () => (
  <Stage>
    <VideoTimelineRail
      title="Bốn cột mốc của giải tích"
      items={[
        {time: '1665', title: 'Newton', detail: 'Phương pháp thông lượng'},
        {time: '1684', title: 'Leibniz', detail: 'Ký hiệu $dx$ và $\\int$', emphasis: true},
        {time: '1821', title: 'Cauchy', detail: 'Định nghĩa giới hạn'},
        {time: '1872', title: 'Weierstrass', detail: 'Ngôn ngữ $\\varepsilon$–$\\delta$'},
      ]}
    />
  </Stage>
);

export const ProcessChevronFlowDemo: React.FC = () => (
  <Stage>
    <VideoProcessChevronFlow
      title="Khảo sát hàm số"
      steps={[
        {title: 'Tập xác định', detail: 'Tìm $D$'},
        {title: 'Đạo hàm', detail: "Giải $f'(x) = 0$"},
        {title: 'Bảng biến thiên', detail: 'Xét dấu từng khoảng', emphasis: true},
        {title: 'Đồ thị', detail: 'Điểm đặc biệt'},
      ]}
    />
  </Stage>
);

export const CycleRadialDiagramDemo: React.FC = () => (
  <Stage>
    <VideoCycleRadialDiagram
      centerLabel="Vòng tuần hoàn nước"
      nodes={[
        {title: 'Bay hơi', detail: 'Mặt biển'},
        {title: 'Ngưng tụ', detail: 'Tạo mây', emphasis: true},
        {title: 'Mưa', detail: 'Rơi xuống đất'},
        {title: 'Chảy tràn', detail: 'Về biển'},
      ]}
    />
  </Stage>
);

export const HierarchyTreeGraphDemo: React.FC = () => (
  <Stage>
    <VideoHierarchyTreeGraph
      root={{
        id: 'so',
        title: 'Số thực $\\mathbb{R}$',
        children: [
          {
            id: 'huu-ti',
            title: 'Số hữu tỉ $\\mathbb{Q}$',
            children: [{id: 'nguyen', title: 'Số nguyên $\\mathbb{Z}$', children: [{id: 'tu-nhien', title: 'Số tự nhiên $\\mathbb{N}$'}]}],
          },
          {
            id: 'vo-ti',
            title: 'Số vô tỉ',
            emphasis: true,
            children: [{id: 'can', title: '$\\sqrt{2}$'}, {id: 'pi', title: '$\\pi$'}],
          },
        ],
      }}
    />
  </Stage>
);

export const MatrixQuadrant2x2Demo: React.FC = () => (
  <Stage>
    <VideoMatrixQuadrant2x2
      yAxisLabel="Quan trọng"
      xAxisLabel="Khẩn cấp"
      quadrants={[
        {badge: 'II', title: 'Lên lịch', detail: 'Ôn tập định kỳ'},
        {badge: 'I', title: 'Làm ngay', detail: 'Bài nộp ngày mai', emphasis: true},
        {badge: 'IV', title: 'Bỏ qua', detail: 'Lướt mạng'},
        {badge: 'III', title: 'Giảm bớt', detail: 'Tin nhắn nhóm'},
      ]}
    />
  </Stage>
);

export const VennOverlapDiagramDemo: React.FC = () => (
  <Stage>
    <VideoVennOverlapDiagram
      intersectionLabel="$A \cap B$"
      sets={[
        {title: 'Tập $A$', detail: 'Bội của 2', items: ['2, 4, 8']},
        {title: 'Tập $B$', detail: 'Bội của 3', items: ['3, 9, 15']},
      ]}
    />
  </Stage>
);

export const ConnectorAnnotationDemo: React.FC = () => (
  <Stage>
    <VideoConnectorAnnotation
      from={{x: 120, y: 210}}
      to={{x: 340, y: 70}}
      title="Cực đại tại $x = 0$"
      width={720}
      height={280}
      style={{margin: '0 auto'}}
    />
  </Stage>
);
