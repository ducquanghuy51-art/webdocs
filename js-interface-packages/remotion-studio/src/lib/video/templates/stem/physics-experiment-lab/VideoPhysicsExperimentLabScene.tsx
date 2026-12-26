import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoTraceTable} from '../../../../domains/code/VideoTraceTable';
import {defineVideoTemplate, FitFormula, HEADER_FRAMES, limitItems, risingStyle, TemplateText, type TemplateBodyProps} from '../../shared';
import {StemFigure} from '../StemFigure';
import {StemRows} from '../StemRows';
import {StemSplit} from '../StemSplit';
import {FIGURE_FRAMES, FIGURE_START, ROWS_START, isSquarish, isWide, stemEnterFrames} from '../stemParts';
import {physicsExperimentLabProfile} from './profile';

export type VideoPhysicsExperimentLabSceneProps = TemplateProps<'video', 'physics-experiment-lab'>;

const Body: React.FC<TemplateBodyProps<'physics-experiment-lab'>> = ({data, scene, stagger}) => {
  const measurements = limitItems(data.measurements, data.maxItems);
  const rows = measurements.shown.map((item) =>
    typeof item === 'string'
      ? {value: item}
      : {label: item.label, value: item.unit ? `${item.value} ${item.unit}` : item.value},
  );
  const table = data.dataTable;
  const figure = data.visual ? (
    <div style={risingStyle(scene.progress(FIGURE_START, 20), scene.space(16))}>{data.visual}</div>
  ) : table ? (
    <StemFigure scene={scene} magnify={isSquarish(scene) ? 0.88 : 1} height={scene.stage.height * 0.4}>
      {(width) => (
        <VideoTraceTable
          title={table.title}
          columns={table.columns.map((c) => (c.unit ? `${c.label} (${c.unit})` : c.label))}
          steps={table.rows.map((row, index) => ({
            step: index + 1,
            values: Object.fromEntries(
              table.columns.map((c) => [c.unit ? `${c.label} (${c.unit})` : c.label, String(row.cells[c.key] ?? '')]),
            ),
          }))}
          width={width}
          progress={scene.progress(FIGURE_START, FIGURE_FRAMES)}
        />
      )}
    </StemFigure>
  ) : null;
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: scene.space(isWide(scene) ? 32 : 24)}}>
      {data.hypothesis ? (
        <div style={{color: scene.theme.colors.textSecondary, ...risingStyle(scene.progress(HEADER_FRAMES, 16), scene.space(12))}}>
          Giả thuyết: <TemplateText>{data.hypothesis}</TemplateText>
        </div>
      ) : null}
      <StemSplit
        scene={scene}
        figure={figure}
        aside={
          <div style={{display: 'grid', gap: scene.space(24)}}>
            {data.formulaLatex ? (
      <FitFormula
        latex={data.formulaLatex}
        maxSize={Math.round(scene.type.display * (isSquarish(scene) ? 0.75 : 1) * 0.6)}
        minSize={Math.round(24 * scene.unit)}
        color={scene.theme.colors.textPrimary}
        progress={scene.progress(HEADER_FRAMES, 24)}
        spokenLabel={data.title}
      />
            ) : null}
            <StemRows scene={scene} rows={rows} stagger={stagger} hidden={measurements.hidden} />
          </div>
        }
      />
      <p
        data-prose="true"
        style={{
          margin: 0,
          fontSize: scene.type.subtitle,
          lineHeight: 1.4,
          fontWeight: 600,
          color: scene.theme.colors.accent,
          textWrap: 'balance',
          ...risingStyle(scene.progress(ROWS_START + rows.length * stagger, 16), scene.space(16)),
        }}
      >
        <TemplateText>{data.conclusion}</TemplateText>
      </p>
    </div>
  );
};

/** Giả thuyết, số đo làm bằng chứng, rồi kết luận. */
export const VideoPhysicsExperimentLabScene: React.FC<VideoPhysicsExperimentLabSceneProps> = defineVideoTemplate({
  profile: physicsExperimentLabProfile,
  Body,
  stagger: 10,
  enterFrames: (data, stagger) => stemEnterFrames(data.measurements.length + 1, stagger),
});
