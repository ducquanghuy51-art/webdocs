import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {completeSlidingIncline} from '@webdocs/domain-visuals/physics';
import {VideoForceVector} from '../../../../domains/physics/VideoForceVector';
import {defineVideoTemplate, limitItems, type TemplateBodyProps} from '../../shared';
import {StemFigure} from '../StemFigure';
import {StemRows} from '../StemRows';
import {StemSplit} from '../StemSplit';
import {FIGURE_FRAMES, FIGURE_START, isWide, stemEnterFrames} from '../stemParts';
import {physicsForceDiagramProfile} from './profile';

type ContractProps = TemplateProps<'video', 'physics-force-diagram'>;

/** `quantities` bỏ được khi sơ đồ chỉ có góc nghiêng: danh sách tính cùng hình. */
export type VideoPhysicsForceDiagramSceneProps = Omit<ContractProps, 'quantities'> & Partial<Pick<ContractProps, 'quantities'>>;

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

const Template = defineVideoTemplate({
  profile: physicsForceDiagramProfile,
  Body,
  stagger: 10,
  enterFrames: (data, stagger) => stemEnterFrames(data.quantities.length, stagger),
});

/** Sơ đồ lực lớn, các đại lượng bên cạnh. */
export const VideoPhysicsForceDiagramScene: React.FC<VideoPhysicsForceDiagramSceneProps> = (props) => {
  const computed = completeSlidingIncline(props.forceDiagram);
  return (
    <Template
      {...props}
      forceDiagram={computed?.forceDiagram ?? props.forceDiagram}
      // Thiếu cả hai thì phép kiểm hợp đồng của khung báo lỗi.
      quantities={(props.quantities ?? computed?.quantities)!}
    />
  );
};
VideoPhysicsForceDiagramScene.displayName = Template.displayName;
