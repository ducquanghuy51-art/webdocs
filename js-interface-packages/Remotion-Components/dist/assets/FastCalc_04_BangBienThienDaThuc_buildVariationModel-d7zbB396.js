var e=`import React, {useMemo} from 'react';
import {Sequence} from 'remotion';
import {Fade, Latex, StageLayout, useVideoTheme} from '@lib/core';
import {SlideFrame, TitleCard} from '@lib/general';
import {VariationTable} from '@lib/math';
import {buildVariationModel, createFunction} from 'fastcalc';
import {fromFastCalcVariation} from '../adapters/jsCompute';

export const VARIATION_POLY_DURATION_FRAMES = 240;

const VariationPolyScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const fCubic = createFunction('x^3 - 3*x + 1', {id: 'vt-cubic'});
    const fQuartic = createFunction('x^4 - 2*x^2', {id: 'vt-quartic'});
    const cubicUi = fromFastCalcVariation(buildVariationModel(fCubic, [-3, 3]));
    const quarticUi = fromFastCalcVariation(buildVariationModel(fQuartic, [-2.5, 2.5]));
    return {cubicUi, quarticUi};
  }, []);

  return (
    <SlideFrame title="Bảng biến thiên Hàm Đa thức" subtitle="buildVariationModel → fromFastCalcVariation → <VariationTable />">
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center', width: '100%'}}>
        <Fade inFrames={12}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
            <Latex latex="y = x^3 - 3x + 1 \\quad (\\text{2 cực trị tại } x = \\pm 1)" mathStyle="display" fontSize={26} color={theme.colors.textPrimary} />
            <VariationTable
              nodes={data.cubicUi.nodes}
              intervals={data.cubicUi.intervals}
              width={1120}
              highlightColumn={1}
              revealMode="sequential"
              delayFrames={6}
              stepFrames={12}
            />
          </div>
        </Fade>
        <Fade inFrames={14} delayFrames={45}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
            <Latex latex="y = x^4 - 2x^2 \\quad (\\text{3 cực trị tại } x \\in \\{-1, 0, 1\\})" mathStyle="display" fontSize={26} color={theme.colors.textPrimary} />
            <VariationTable
              nodes={data.quarticUi.nodes}
              intervals={data.quarticUi.intervals}
              width={1120}
              highlightColumn={2}
              revealMode="sequential"
              delayFrames={50}
              stepFrames={10}
            />
          </div>
        </Fade>
      </div>
    </SlideFrame>
  );
};

export const VariationTablePolyFastCalc: React.FC = () => (
  <StageLayout>
    <Sequence from={0} durationInFrames={50}>
      <TitleCard
        title="VariationTable · Hàm Đa thức"
        subtitle="Hàm bậc 3 và bậc 4 trùng phương từ fastcalc"
        fadeInFrames={14}
        fadeOutEndFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={VARIATION_POLY_DURATION_FRAMES - 50}>
      <VariationPolyScene />
    </Sequence>
  </StageLayout>
);
`;export{e as default};