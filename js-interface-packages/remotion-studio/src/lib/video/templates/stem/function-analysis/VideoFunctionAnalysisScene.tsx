import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoVariationTable} from '../../../../domains/math/VideoVariationTable';
import {defineVideoTemplate, FitFormula, HEADER_FRAMES, limitItems, type TemplateBodyProps} from '../../shared';
import {StemFigure} from '../StemFigure';
import {StemRows} from '../StemRows';
import {StemSplit} from '../StemSplit';
import {FIGURE_FRAMES, FIGURE_START, isSquarish, isWide, stemEnterFrames} from '../stemParts';
import {functionAnalysisProfile} from './profile';

export type VideoFunctionAnalysisSceneProps = TemplateProps<'video', 'function-analysis'>;

const Body: React.FC<TemplateBodyProps<'function-analysis'>> = ({data, scene, stagger}) => {
  const points = limitItems(data.keyPoints ?? [], data.maxItems);
  const rows = [
    ...(data.domainLatex ? [{label: 'Tập xác định', value: `$${data.domainLatex}$`}] : []),
    ...points.shown.map(({label, value, unit}) => ({label, value: unit ? `${value} ${unit}` : value})),
  ];
  const table = data.variationTable;
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: scene.space(isWide(scene) ? 32 : 24)}}>
      <FitFormula
        latex={data.formulaLatex}
        maxSize={Math.round(scene.type.display * (isSquarish(scene) ? 0.75 : 1) * (isWide(scene) ? 0.9 : 1))}
        minSize={Math.round(24 * scene.unit)}
        color={scene.theme.colors.textPrimary}
        progress={scene.progress(HEADER_FRAMES, 24)}
        spokenLabel={data.title}
      />
      <StemSplit
        scene={scene}
        ratio={0.32}
        figure={
          table ? (
            <StemFigure scene={scene} magnify={isSquarish(scene) ? 0.82 : 1} height={scene.stage.height * 0.46}>
              {(width) => <VideoVariationTable {...table} width={width} progress={scene.progress(FIGURE_START, FIGURE_FRAMES)} />}
            </StemFigure>
          ) : null
        }
        aside={rows.length ? <StemRows scene={scene} rows={rows} stagger={stagger} hidden={points.hidden} /> : null}
      />
    </div>
  );
};

/** Công thức, bảng biến thiên rồi các điểm đặc biệt. */
export const VideoFunctionAnalysisScene: React.FC<VideoFunctionAnalysisSceneProps> = defineVideoTemplate({
  profile: functionAnalysisProfile,
  Body,
  stagger: 10,
  enterFrames: (data, stagger) => stemEnterFrames((data.keyPoints?.length ?? 0) + 1, stagger),
});
