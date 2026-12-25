import React, {useMemo} from 'react';
import {Sequence} from 'remotion';
import {TitleCard} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';
import {SplitFrame} from '@lib/general';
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
  statOutliers,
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
    const outRes = statOutliers(raw);
    const oProps = fromFastStatsOutliers(raw, outRes);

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
    <VideoStageLayout>
      <Sequence from={0} durationInFrames={70}>
        <TitleCard
          title="Phân phối Đồng thời & Ngoại lai"
          subtitle="Tích hợp statJointRV · statOutliers · statEmpiricalProb (faststats)"
          fadeInFrames={16}
          outFrames={12}
          totalFrames={70}
        />
      </Sequence>

      <Sequence from={70} durationInFrames={145}>
        <SplitFrame
          ratio={[1.2, 1]}
          primary={<StatJointRVMatrixView {...jointProps} />}
          secondary={
            <StatDiscretePMFChart
              title="Phân phối biên của Y"
              outcomes={pmfItems}
              expectedValue={jointProps.meanY}
            />
          }
        />
      </Sequence>

      <Sequence from={215} durationInFrames={145}>
        <SplitFrame
          ratio={[1, 1]}
          primary={<StatOutlierFencePlot {...outlierProps} />}
          secondary={<StatEmpiricalConvergencePlot {...empProps} />}
        />
      </Sequence>
    </VideoStageLayout>
  );
};
