import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoMoleculeDiagram} from '../../../../domains/chemistry/VideoMoleculeDiagram';
import {defineVideoTemplate, FitFormula, HEADER_FRAMES, limitItems, risingStyle, TemplateText, type TemplateBodyProps} from '../../shared';
import {StemFigure} from '../StemFigure';
import {StemRows} from '../StemRows';
import {StemSplit} from '../StemSplit';
import {FIGURE_FRAMES, FIGURE_START, ROWS_START, isSquarish, isWide, stemEnterFrames} from '../stemParts';
import {chemistryMolecularProfile} from './profile';

export type VideoChemistryMolecularSceneProps = TemplateProps<'video', 'chemistry-molecular'>;

/** Đặt phân tử giữa khung và phóng đều, giữ nguyên góc liên kết. */
function centerAtoms<T extends {x: number; y: number}>(atoms: readonly T[], width: number, height: number): T[] {
  const margin = 56;
  const xs = atoms.map((atom) => atom.x);
  const ys = atoms.map((atom) => atom.y);
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const scale = Math.min(
    1.6,
    (width - 2 * margin) / Math.max(1, right - left),
    (height - 2 * margin) / Math.max(1, bottom - top),
  );
  return atoms.map((atom) => ({
    ...atom,
    x: width / 2 + (atom.x - (left + right) / 2) * scale,
    y: height / 2 + (atom.y - (top + bottom) / 2) * scale,
  }));
}

const Body: React.FC<TemplateBodyProps<'chemistry-molecular'>> = ({data, scene, stagger}) => {
  const properties = limitItems(data.properties ?? [], data.maxItems);
  const rows = properties.shown.map(({label, value, unit}) => ({label, value: unit ? `${value} ${unit}` : value}));
  const atoms = data.atoms;
  // Phân tử thẳng không cần khung cao bằng phân tử phẳng.
  const isLinear = atoms?.every((atom) => atom.y === atoms[0].y);
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: scene.space(isWide(scene) ? 32 : 24)}}>
      <FitFormula
        latex={data.formulaLatex}
        maxSize={Math.round(scene.type.display * (isSquarish(scene) ? 0.75 : 1) * (isWide(scene) ? 0.9 : 1.1))}
        minSize={Math.round(24 * scene.unit)}
        color={scene.theme.colors.accent}
        progress={scene.progress(HEADER_FRAMES, 24)}
        spokenLabel={data.title}
      />
      <StemSplit
        scene={scene}
        figure={
          atoms ? (
            <StemFigure scene={scene} magnify={atoms.length > 6 ? 1.35 : 1.8} minZoom={1.6} minSize={isLinear ? [360, 160] : [420, 340]} height={scene.stage.height * (isLinear ? (isWide(scene) ? 0.34 : 0.3) : isWide(scene) ? 0.56 : 0.38)}>
              {(width, height) => (
                <VideoMoleculeDiagram atoms={centerAtoms(atoms, width, height)} bonds={data.bonds ?? []} width={width} height={height} progress={scene.progress(FIGURE_START, FIGURE_FRAMES)} />
              )}
            </StemFigure>
          ) : null
        }
        aside={
          data.geometry || rows.length ? (
            <div style={{display: 'grid', gap: scene.space(24)}}>
              {data.geometry ? (
                <div style={risingStyle(scene.progress(ROWS_START, 16), scene.space(12))}>
                  <TemplateText>{data.geometry}</TemplateText>
                </div>
              ) : null}
              <StemRows scene={scene} rows={rows} stagger={stagger} hidden={properties.hidden} />
            </div>
          ) : null
        }
      />
    </div>
  );
};

/** Công thức, hình cấu trúc, dạng hình học và tính chất. */
export const VideoChemistryMolecularScene: React.FC<VideoChemistryMolecularSceneProps> = defineVideoTemplate({
  profile: chemistryMolecularProfile,
  Body,
  stagger: 10,
  enterFrames: (data, stagger) => stemEnterFrames((data.properties?.length ?? 0) + 1, stagger),
});
