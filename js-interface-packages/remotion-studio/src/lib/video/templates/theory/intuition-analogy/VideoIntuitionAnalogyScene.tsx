import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {defineVideoTemplate, TemplateText, type TemplateBodyProps} from '../../shared';
import {ItemText} from '../ItemText';
import {SectionLabel} from '../SectionLabel';
import {enter, hairline, isSquarish, isTight, toItem} from '../parts';
import {intuitionAnalogyProfile} from './profile';

export type VideoIntuitionAnalogySceneProps = TemplateProps<'video', 'intuition-analogy'>;

const ANALOGY_START = 12;
const CONCEPT_START = 54;
const MAPPING_START = 100;

const Body: React.FC<TemplateBodyProps<'intuition-analogy'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, space, progress} = scene;
  const mappings = data.mappings ?? [];
  const isWide = stage.isLandscape;
  const tight = isTight(scene, mappings.length > 0);
  const titleSize = tight ? type.subtitle : Math.round(type.subtitle * 1.25);
  const detailSize = tight ? type.body : mappings.length > 0 ? type.subtitle : Math.round(type.subtitle * 1.3);
  const isSideBySide = isWide || isSquarish(scene);
  const side = (label: string, entry: VideoIntuitionAnalogySceneProps['analogy'], start: number, accent: boolean) => (
    <div
      style={{
        display: 'grid',
        gap: space(12),
        alignContent: 'start',
        borderTop: `${theme.stroke.emphasis * 2}px solid ${accent ? theme.colors.accent : theme.colors.textSecondary}`,
        paddingTop: space(16),
        ...enter(scene, start, 20),
      }}
    >
      <SectionLabel scene={scene} color={accent ? theme.colors.accent : undefined}>
        {label}
      </SectionLabel>
      <ItemText scene={scene} item={toItem(entry)} titleSize={titleSize} detailSize={detailSize} />
    </div>
  );
  // Khổ dọc: mỗi cặp xếp hai tầng để chữ không bị ép vào cột hẹp.
  const isPairStacked = stage.height / stage.width > 1.5;
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(tight ? 24 : 48)}}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isSideBySide ? (data.visual && isWide ? '1fr 1fr 0.8fr' : '1fr 1fr') : 'minmax(0, 1fr)',
          gap: space(isWide ? 48 : 32),
        }}
      >
        {side('Trực giác', data.analogy, ANALOGY_START, false)}
        {side('Khái niệm', data.concept, CONCEPT_START, true)}
        {data.visual ? <div style={{alignSelf: 'center', ...enter(scene, ANALOGY_START, 20)}}>{data.visual}</div> : null}
      </div>
      {mappings.length > 0 ? (
        <ul style={{margin: 0, padding: 0, listStyle: 'none', borderTop: hairline(scene), fontSize: tight ? type.body : type.subtitle, opacity: progress(MAPPING_START - 12, 12)}}>
          {mappings.map((pair, index) => {
            const start = MAPPING_START + index * stagger;
            return (
              <li
                key={pair.intuition}
                style={{
                  display: 'grid',
                  gridTemplateColumns: isPairStacked ? 'max-content minmax(0, 1fr)' : 'minmax(0, 1fr) max-content minmax(0, 1fr)',
                  columnGap: space(24),
                  alignItems: 'baseline',
                  padding: `${space(tight ? 8 : 12)}px 0`,
                  borderBottom: hairline(scene),
                  ...enter(scene, start),
                }}
              >
                <span style={{gridColumn: isPairStacked ? '1 / -1' : undefined, color: theme.colors.textSecondary}}>
                  <TemplateText>{pair.intuition}</TemplateText>
                </span>
                <span aria-hidden="true" style={{color: theme.colors.accent, fontWeight: 600}}>
                  →
                </span>
                <span style={{fontWeight: 600, textWrap: 'pretty'}}>
                  <TemplateText>{pair.concept}</TemplateText>
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
};

/** Hình ảnh quen thuộc đi trước, khái niệm chính thức đi sau, rồi nối từng cặp. */
export const VideoIntuitionAnalogyScene: React.FC<VideoIntuitionAnalogySceneProps> = defineVideoTemplate({
  profile: intuitionAnalogyProfile,
  Body,
  stagger: 24,
  enterFrames: (data, stagger) =>
    data.mappings?.length ? MAPPING_START + data.mappings.length * stagger + 8 : CONCEPT_START + 24,
});
