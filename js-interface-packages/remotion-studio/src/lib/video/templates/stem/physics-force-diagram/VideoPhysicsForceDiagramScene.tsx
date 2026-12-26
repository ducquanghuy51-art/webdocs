import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoForceVector} from '../../../../domains/physics/VideoForceVector';
import {defineVideoTemplate, limitItems, type TemplateBodyProps} from '../../shared';
import {StemFigure} from '../StemFigure';
import {StemRows} from '../StemRows';
import {StemSplit} from '../StemSplit';
import {FIGURE_FRAMES, FIGURE_START, isWide, stemEnterFrames} from '../stemParts';
import {physicsForceDiagramProfile} from './profile';

export type VideoPhysicsForceDiagramSceneProps = TemplateProps<'video', 'physics-force-diagram'>;

const Body: React.FC<TemplateBodyProps<'physics-force-diagram'>> = ({data, scene, stagger}) => {
  const quantities = limitItems(data.quantities, data.maxItems);
  const rows = quantities.shown.map((item) => {
    if (typeof item === 'string') return {value: item};
    const value = [item.value, item.unit].filter(Boolean).join(' ');
    return {label: `$${item.symbolLatex}$ · ${item.meaning}`, value};
  });
  const diagram = data.forceDiagram;
  return (
    <StemSplit
      scene={scene}
      figure={
        diagram ? (
          <StemFigure scene={scene} magnify={1.35} minSize={[360, 250]} height={scene.stage.height * (isWide(scene) ? 0.62 : 0.4)}>
            {(width, height) => (
              <VideoForceVector {...diagram} width={width} height={height} progress={scene.progress(FIGURE_START, FIGURE_FRAMES)} />
            )}
          </StemFigure>
        ) : null
      }
      aside={<StemRows scene={scene} rows={rows} stagger={stagger} hidden={quantities.hidden} />}
    />
  );
};

/** Sơ đồ lực lớn, các đại lượng bên cạnh. */
export const VideoPhysicsForceDiagramScene: React.FC<VideoPhysicsForceDiagramSceneProps> = defineVideoTemplate({
  profile: physicsForceDiagramProfile,
  Body,
  stagger: 10,
  enterFrames: (data, stagger) => stemEnterFrames(data.quantities.length, stagger),
});
