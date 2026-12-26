import React from 'react';
import type {ContentItem, TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  HEADER_FRAMES,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {enlarge} from '../enlarge';
import {asItem} from '../asItem';
import {Remaining} from '../Remaining';
import {systemArchitectureProfile} from './profile';

export type VideoSystemArchitectureSceneProps = TemplateProps<'video', 'system-architecture'>;

const FIRST_LAYER = HEADER_FRAMES + 6;

function planBeats(data: VideoSystemArchitectureSceneProps, stagger: number) {
  const layers = limitItems(data.layers ?? [], data.maxItems);
  return {layers, end: FIRST_LAYER + Math.max(0, layers.shown.length - 1) * stagger + 18};
}

const Body: React.FC<TemplateBodyProps<'system-architecture'>> = ({data, scene: base, stagger}) => {
  const {layers} = planBeats(data, stagger);
  const scene = enlarge(base, layers.shown.length <= 2 ? 1.5 : layers.shown.length <= 4 ? 1.2 : 1);
  const {theme, stage, type, space, progress} = scene;
  const {accent, accentSoft, textSecondary, border, surface} = theme.colors;
  const isWide = stage.width / stage.height >= 1.4;
  const gap = space(layers.shown.length > 4 ? 24 : 32);

  return (
    <div style={{display: 'grid', gap: space(12)}}>
      <ol style={{margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap}}>
        {layers.shown.map((entry, index) => {
          const layer = asItem<Partial<ContentItem> & {metric?: string}>(entry as Partial<ContentItem> | string);
          const start = FIRST_LAYER + index * stagger;
          const hot = Boolean(layer.emphasis);
          return (
            <li
              key={index}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: space(32),
                padding: `${space(layers.shown.length > 4 ? 16 : 24)}px ${space(32)}px`,
                borderRadius: theme.radius.md,
                border: `${theme.stroke.emphasis}px solid ${hot ? accent : border}`,
                background: hot ? accentSoft : surface,
                ...risingStyle(progress(start, 18), space(16)),
              }}
            >
              {index > 0 ? (
                // Mũi tên nằm giữa khe với tầng trên.
                <svg
                  width={gap}
                  height={gap}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  style={{position: 'absolute', top: -gap - theme.stroke.emphasis, left: '50%', marginLeft: -gap / 2}}
                >
                  <path d="M12 2 V21 M5 14 L12 21 L19 14" fill="none" stroke={textSecondary} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
              <span style={{fontFamily: theme.fonts.mono, fontWeight: 600, color: hot ? accent : textSecondary}}>
                {layer.badge ?? index + 1}
              </span>
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: isWide ? 'row' : 'column',
                  flexWrap: isWide ? 'wrap' : 'nowrap',
                  alignItems: isWide ? 'baseline' : 'flex-start',
                  columnGap: space(32),
                  textWrap: 'pretty',
                }}
              >
                {layer.title ? (
                  <span style={{fontSize: type.subtitle, fontWeight: 600, lineHeight: theme.lineHeights.heading}}>
                    <TemplateText>{layer.title}</TemplateText>
                  </span>
                ) : null}
                {layer.detail ? (
                  <span style={{color: layer.title ? textSecondary : undefined}}>
                    <TemplateText>{layer.detail}</TemplateText>
                  </span>
                ) : null}
              </div>
              {layer.metric ? (
                <span style={{fontFamily: theme.fonts.mono, fontWeight: 600, color: accent, flexShrink: 0}}>
                  {layer.metric}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
      <Remaining scene={scene} count={layers.hidden} />
    </div>
  );
};

/** Các tầng của hệ thống dựng lần lượt từ trên xuống, nối bằng mũi tên. */
export const VideoSystemArchitectureScene: React.FC<VideoSystemArchitectureSceneProps> = defineVideoTemplate({
  profile: systemArchitectureProfile,
  Body,
  stagger: 30,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
