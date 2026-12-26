import React, {useMemo} from 'react';
import {Sequence} from 'remotion';
import {VideoTitleCard} from '@lib/primitives';
import {PhoneStage} from '../shared/PhoneStage';
import {VideoFrame} from '@lib/general';
import {
  StatDiscretePMFChart,
  StatEmpiricalConvergencePlot,
  StatJointRVMatrixView,
  StatOutlierFencePlot,
} from '@lib/charts';
import {
  createRaw,
  statEmpiricalProb,
  statJointRV,
  statProbBound,
} from 'faststats';
import {
  fromFastStatsEmpiricalProb,
  fromFastStatsJointRV,
  fromFastStatsOutliers,
} from '../../src/lib/compute';

export const FASTSTATS_JOINT_RV_DURATION_FRAMES = 360;

export const FastStatsJointRVVideo: React.FC = () => {
  const {jointProps, outlierProps, empProps, pmfItems} = useMemo(() => {
    const probs = [
      [0.12, 0.18, 0.1],
      [0.08, 0.27, 0.25],
    ];
    const joint = statJointRV({xs: [0, 1], ys: [1, 2, 3], probs});
    const jProps = fromFastStatsJointRV(joint, {
      xLabels: ['X=0', 'X=1'],
      yLabels: ['Y=1', 'Y=2', 'Y=3'],
      jointMatrix: probs,
    });

    const raw = createRaw([12, 14, 15, 15, 16, 17, 18, 19, 20, 34]);
    const oProps = fromFastStatsOutliers(raw);

    const emp = statEmpiricalProb([1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1], 1);
    const bound = statProbBound({inequality: 'markov', mean: 0.5, threshold: 0.8});
    const eProps = fromFastStatsEmpiricalProb(emp, {
      theoreticalProb: 0.5,
      bound,
    });

    const pmf = joint.marginalY.map((p, idx) => ({
      // Để trống `label`: hình chỉ đối chiếu được kỳ vọng khi mọi giá trị là số.
      x: idx + 1,
      p,
    }));

    return {
      jointProps: jProps,
      outlierProps: oProps,
      empProps: eProps,
      pmfItems: pmf,
    };
  }, []);

  return (
    <PhoneStage>
      <Sequence from={0} durationInFrames={70}>
        <VideoTitleCard
          title="Phân phối Đồng thời & Ngoại lai"
          subtitle="Phân phối biên, hàng rào Tukey và xác suất thực nghiệm"
          fadeInFrames={16}
          outFrames={12}
          totalFrames={70}
        />
      </Sequence>

      <Sequence from={70} durationInFrames={75}>
        <VideoFrame contentAlign="center">
          <div style={{width: 600, margin: '0 auto', zoom: 1.8}}>
            <StatJointRVMatrixView {...jointProps} />
          </div>
        </VideoFrame>
      </Sequence>
      <Sequence from={145} durationInFrames={70}>
        <VideoFrame contentAlign="center">
          <div style={{width: 660, margin: '0 auto', zoom: 1.6}}>
            <StatDiscretePMFChart
              title="Phân phối biên của Y"
              outcomes={pmfItems}
              expectedValue={jointProps.meanY}
              width={660}
              height={380}
            />
          </div>
        </VideoFrame>
      </Sequence>
      <Sequence from={215} durationInFrames={75}>
        <VideoFrame contentAlign="center">
          <div style={{width: 560, margin: '0 auto', zoom: 2}}>
            <StatOutlierFencePlot {...outlierProps} />
          </div>
        </VideoFrame>
      </Sequence>
      <Sequence from={290} durationInFrames={70}>
        <VideoFrame contentAlign="center">
          <div style={{width: 560, margin: '0 auto', zoom: 2}}>
            <StatEmpiricalConvergencePlot {...empProps} />
          </div>
        </VideoFrame>
      </Sequence>
    </PhoneStage>
  );
};
