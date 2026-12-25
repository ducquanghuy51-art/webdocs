import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  buildFastGraphDijkstraScene,
  FastSceneView,
  FastTableView,
} from '../../../../lib/compute';

export const FastSceneViewDemo: React.FC = () => {
      const scene = buildFastGraphDijkstraScene();
      return (
        <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40}}>
          <FastSceneView scene={scene} durationFrames={60} />
        </AbsoluteFill>
      );
    };

export const FastTableViewDemo: React.FC = () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <FastTableView
          data={{
            caption: 'Bảng thống kê mẫu',
            headers: ['Chỉ số', 'Giá trị'],
            alignments: ['left', 'right'],
            rows: [
              ['Trung bình', 7.45],
              ['Độ lệch chuẩn', 1.18],
            ],
          }}
        />
      </AbsoluteFill>
    );
