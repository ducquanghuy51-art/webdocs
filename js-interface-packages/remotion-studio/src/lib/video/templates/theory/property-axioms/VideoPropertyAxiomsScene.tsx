import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {defineVideoTemplate, FitFormula, TemplateText, type TemplateBodyProps} from '../../shared';
import {NumberDot} from '../NumberDot';
import {enter, hairline, isSquarish, isTight} from '../parts';
import {propertyAxiomsProfile} from './profile';

export type VideoPropertyAxiomsSceneProps = TemplateProps<'video', 'property-axioms'>;

const FIRST_START = 16;

const Body: React.FC<TemplateBodyProps<'property-axioms'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, unit, space, progress} = scene;
  const count = data.axioms.length;
  const active = data.activeIndex;
  // Ít mục thì mỗi mục một cột; nhiều mục xếp hai hàng. Khổ hẹp xếp thành từng hàng.
  const tight = isTight(scene, count > 3 || (isSquarish(scene) && count > 2));
  const columns = stage.isLandscape ? (count <= 3 ? count : count === 4 ? 2 : 3) : tight || (isSquarish(scene) && count === 2) ? 2 : 1;
  const isRoomy = count <= 3;
  return (
    <ol
      style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'grid',
        fontSize: tight ? type.body : isRoomy ? type.subtitle : Math.round(type.body * 1.1),
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: `${space(stage.isLandscape ? 48 : tight ? 16 : 32)}px ${space(tight ? 32 : 48)}px`,
      }}
    >
      {data.axioms.map((axiom, index) => {
        const start = FIRST_START + index * stagger;
        const isActive = active === index || (active === undefined && Boolean(axiom.emphasis));
        const isMuted = active !== undefined && !isActive;
        return (
          <li
            key={index}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr)',
              alignContent: 'start',
              gap: space(isRoomy && stage.isLandscape ? 24 : tight ? 8 : 12),
              borderTop: isActive
                ? `${theme.stroke.emphasis * 2}px solid ${theme.colors.accent}`
                : hairline(scene),
              paddingTop: space(tight ? 8 : 16),
              color: isMuted ? theme.colors.textSecondary : theme.colors.textPrimary,
              ...enter(scene, start),
            }}
          >
            <div style={{display: 'flex', gap: space(16), alignItems: 'center'}}>
              <NumberDot scene={scene} value={axiom.badge ?? index + 1} size={type.body} active={isActive} />
              {axiom.title ? (
                <span style={{fontWeight: 600, fontSize: tight ? type.body : Math.round(type.subtitle * (isRoomy ? 1.15 : 1)), lineHeight: theme.lineHeights.heading}}>
                  <TemplateText>{axiom.title}</TemplateText>
                </span>
              ) : null}
            </div>
            <FitFormula
              latex={axiom.latex}
              maxSize={Math.round(type.title * (tight ? 0.8 : count <= 2 ? 1.6 : isRoomy ? 1.25 : 1))}
              minSize={Math.round(24 * unit)}
              color={isMuted ? theme.colors.textSecondary : theme.colors.accent}
              progress={progress(start + 8, 20)}
              spokenLabel={axiom.title}
            />
            {axiom.detail ? (
              <div style={{textWrap: 'pretty'}}>
                <TemplateText>{axiom.detail}</TemplateText>
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
};

/** Từng tiên đề một: tên, công thức, rồi ý nghĩa. */
export const VideoPropertyAxiomsScene: React.FC<VideoPropertyAxiomsSceneProps> = defineVideoTemplate({
  profile: propertyAxiomsProfile,
  Body,
  stagger: 36,
  enterFrames: (data, stagger) => FIRST_START + (data.axioms.length - 1) * stagger + 36,
});
