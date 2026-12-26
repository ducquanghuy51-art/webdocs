import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {Latex} from '../../../../primitives/typography/Latex';
import {VideoEnergyProfile} from '../../../../domains/chemistry/VideoEnergyProfile';
import {defineVideoTemplate, FitFormula, HEADER_FRAMES, limitItems, risingStyle, type TemplateBodyProps} from '../../shared';
import {StemFigure} from '../StemFigure';
import {StemRows} from '../StemRows';
import {StemSplit} from '../StemSplit';
import {FIGURE_FRAMES, FIGURE_START, ROWS_START, isSquarish, isWide, stemEnterFrames} from '../stemParts';
import {chemistryReactionProfile} from './profile';

export type VideoChemistryReactionSceneProps = TemplateProps<'video', 'chemistry-reaction'>;

const Body: React.FC<TemplateBodyProps<'chemistry-reaction'>> = ({data, scene, stagger}) => {
  const steps = limitItems(data.mechanismSteps ?? [], data.maxItems);
  const rows = steps.shown.map((step) => ({
    value: typeof step === 'string' ? step : [step.title, step.detail].filter(Boolean).join(': '),
  }));
  const profile = data.energyProfile;
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: scene.space(isWide(scene) ? 32 : 24)}}>
      <FitFormula
        latex={data.formulaLatex}
        maxSize={Math.round(scene.type.display * (isSquarish(scene) ? 0.75 : 1) * (isWide(scene) ? 0.85 : 1))}
        minSize={Math.round(24 * scene.unit)}
        color={scene.theme.colors.accent}
        progress={scene.progress(HEADER_FRAMES, 24)}
        spokenLabel={data.title}
      />
      <StemSplit
        scene={scene}
        figure={
          profile ? (
            // Khung vuông đầy chữ bị thu khoảng 0,72: phóng hình thêm và hạ khung để chỉ số còn đủ 16 px.
            <StemFigure scene={scene} magnify={1.25} minSize={[420, isSquarish(scene) ? 240 : 260]} minZoom={isSquarish(scene) ? 1.4 : 1.3} height={scene.stage.height * (isWide(scene) ? 0.52 : 0.36)}>
              {(width, height) => (
                <VideoEnergyProfile {...profile} width={width} height={height} progress={scene.progress(FIGURE_START, FIGURE_FRAMES)} />
              )}
            </StemFigure>
          ) : null
        }
        aside={
          data.enthalpyLatex || rows.length ? (
            <div style={{display: 'grid', gap: scene.space(24)}}>
              {data.enthalpyLatex ? (
                <div style={{fontSize: scene.type.subtitle, ...risingStyle(scene.progress(ROWS_START, 16), scene.space(12))}}>
                  <Latex latex={data.enthalpyLatex} fontSize="inherit" />
                </div>
              ) : null}
              <StemRows scene={scene} rows={rows} stagger={stagger} hidden={steps.hidden} />
            </div>
          ) : null
        }
      />
    </div>
  );
};

/** Phương trình, giản đồ năng lượng, rồi enthalpy và cơ chế. */
export const VideoChemistryReactionScene: React.FC<VideoChemistryReactionSceneProps> = defineVideoTemplate({
  profile: chemistryReactionProfile,
  Body,
  stagger: 10,
  enterFrames: (data, stagger) => stemEnterFrames((data.mechanismSteps?.length ?? 0) + 1, stagger),
});
