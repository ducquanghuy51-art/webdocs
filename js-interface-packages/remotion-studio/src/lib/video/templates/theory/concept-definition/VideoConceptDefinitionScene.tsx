import React from 'react';
import type {NotationItem, TemplateProps} from '@webdocs/domain-visuals/contracts';
import {FocusInsetFrame} from '../../../../layouts/focus/FocusInsetFrame';
import {Latex, measureLatexWidthPx} from '../../../../primitives/typography/Latex';
import {
  defineVideoTemplate,
  FitFormula,
  HEADER_FRAMES,
  highlightSymbol,
  limitItems,
  mixColors,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
  type TemplateScene,
} from '../../shared';
import {conceptDefinitionProfile} from './profile';

export type VideoConceptDefinitionSceneProps = TemplateProps<'video', 'concept-definition'>;

const FORMULA_START = HEADER_FRAMES + 20;
const FORMULA_FRAMES = 26;
const LAST_ITEM_FRAMES = 24;

/** Nhịp kể: phát biểu, công thức, từng ký hiệu, rồi từng điều kiện. */
function planBeats(data: VideoConceptDefinitionSceneProps, stagger: number) {
  const notations = limitItems(data.notations ?? [], data.maxItems);
  const conditions = limitItems(data.conditions ?? [], data.maxItems);
  const notationStart = data.formulaLatex
    ? FORMULA_START + FORMULA_FRAMES + stagger
    : FORMULA_START;
  // Ký hiệu cuối cùng cần thời gian đọc như các ký hiệu trước nó.
  const conditionStart = notationStart + notations.shown.length * stagger + (notations.shown.length ? stagger : 0);
  const end = conditionStart + conditions.shown.length * stagger + LAST_ITEM_FRAMES;
  return {notations, conditions, notationStart, conditionStart, end};
}

const SectionLabel: React.FC<{scene: TemplateScene; children: string}> = ({scene, children}) => (
  <div
    style={{
      fontSize: scene.type.label,
      fontWeight: 600,
      lineHeight: scene.theme.lineHeights.heading,
      color: scene.theme.colors.textSecondary,
    }}
  >
    {children}
  </div>
);

const Remaining: React.FC<{scene: TemplateScene; count: number}> = ({scene, count}) =>
  count > 0 ? (
    <div style={{fontSize: scene.type.label, color: scene.theme.colors.textSecondary}}>+{count}</div>
  ) : null;

const Body: React.FC<TemplateBodyProps<'concept-definition'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, unit, space, progress} = scene;
  const {accent, textPrimary, textSecondary} = theme.colors;
  const {notations, conditions, notationStart, conditionStart} = planBeats(data, stagger);
  const hasAside = notations.shown.length > 0 || Boolean(data.visual);
  // Khung hẹp hơn 4:3 không đủ chỗ cho hai cột cạnh công thức: công thức chiếm trọn bề ngang,
  // phần giải thích xuống dưới.
  const aspect = stage.width / stage.height;
  const isStacked = aspect < 1.4;
  const hasTwoColumns =
    isStacked &&
    aspect > 0.7 &&
    notations.shown.length > 0 &&
    conditions.shown.length > 0 &&
    (Boolean(data.visual) || aspect > 0.9);
  // Cột hẹp mà ký hiệu dài thì lời giải thích nằm dưới ký hiệu thay vì bên cạnh.
  const isSymbolAbove =
    hasTwoColumns &&
    notations.shown.some(({symbolLatex}) => measureLatexWidthPx(symbolLatex, type.body) > type.body * 3);
  const isStrip = isSymbolAbove && !data.visual;
  const gap = space(isStacked && data.visual ? 24 : 32);

  // Trong lúc giải thích ký hiệu, phần còn lại của công thức lùi về màu chữ thường;
  // giải thích xong thì cả công thức trở lại màu nhấn.
  const notationProgress = notations.shown.map((_, index) =>
    progress(notationStart + index * stagger, stagger),
  );
  const activeIndex = notationProgress.filter((value) => value > 0).length - 1;
  const spotlight = progress(notationStart, 8) - progress(conditionStart, 12);
  const active: NotationItem | undefined =
    spotlight > 0 && notations.shown.length > 0 ? notations.shown[activeIndex] : undefined;
  const formula =
    data.formulaLatex && active
      ? highlightSymbol(data.formulaLatex, active.symbolLatex, accent)
      : data.formulaLatex;

  const conditionBlock =
    conditions.shown.length > 0 ? (
      <div style={{display: 'grid', alignContent: 'start', gap: space(12)}}>
        <div style={risingStyle(progress(conditionStart, 12), space(12))}>
          <SectionLabel scene={scene}>Điều kiện</SectionLabel>
        </div>
        <ul style={{margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: space(8)}}>
          {conditions.shown.map((text, index) => (
            <li
              key={text}
              style={{
                display: 'flex',
                gap: space(12),
                ...risingStyle(progress(conditionStart + index * stagger, 16), space(12)),
              }}
            >
              <span aria-hidden="true" style={{color: textSecondary}}>
                –
              </span>
              <span style={{textWrap: 'pretty'}}>
                <TemplateText>{text}</TemplateText>
              </span>
            </li>
          ))}
        </ul>
        <Remaining scene={scene} count={conditions.hidden} />
      </div>
    ) : null;

  const notationBlock =
    notations.shown.length > 0 ? (
      <div style={{display: 'grid', alignContent: 'start', gap: space(12)}}>
        <div style={risingStyle(progress(notationStart, 12), space(12))}>
          <SectionLabel scene={scene}>Ký hiệu</SectionLabel>
        </div>
        <dl
          style={{
            margin: 0,
            display: 'grid',
            gridTemplateColumns: isStrip
              ? `repeat(${Math.min(3, notations.shown.length)}, minmax(0, 1fr))`
              : isSymbolAbove
                ? 'minmax(0, 1fr)'
                : 'max-content minmax(0, 1fr)',
            columnGap: space(24),
            rowGap: space(12),
            alignItems: isSymbolAbove ? 'start' : 'baseline',
          }}
        >
          {notations.shown.map((item, index) => {
            const isActive = item === active;
            const rising = risingStyle(notationProgress[index], space(12));
            const entry = (
              <>
                <dt style={rising}>
                  <Latex
                    latex={item.symbolLatex}
                    fontSize="inherit"
                    inlineScale={1.1}
                    color={isActive ? accent : textPrimary}
                  />
                </dt>
                <dd style={{margin: 0, textWrap: 'pretty', ...rising}}>
                  <TemplateText>{item.meaning}</TemplateText>
                  {item.unit ? <span style={{color: textSecondary}}> ({item.unit})</span> : null}
                </dd>
              </>
            );
            return isSymbolAbove ? (
              <div key={item.symbolLatex}>{entry}</div>
            ) : (
              <React.Fragment key={item.symbolLatex}>{entry}</React.Fragment>
            );
          })}
        </dl>
        <Remaining scene={scene} count={notations.hidden} />
      </div>
    ) : null;

  const statementSize = data.formulaLatex
    ? type.subtitle
    : Math.round(type.title * (data.statement.length > 80 ? 0.85 : 1.2));
  const explanationStart = data.visual ? FORMULA_START : notationStart;
  const visualBlock = data.visual ? (
    <div style={risingStyle(progress(FORMULA_START, 20), space(16))}>{data.visual}</div>
  ) : null;
  const formulaBlock = formula ? (
    <FitFormula
      latex={formula}
      maxSize={Math.round(type.display * (data.visual ? 0.9 : hasAside ? 1.1 : 1.4))}
      minSize={Math.round(24 * unit)}
      color={mixColors(accent, textPrimary, spotlight)}
      progress={progress(FORMULA_START, FORMULA_FRAMES)}
      spokenLabel={data.title}
    />
  ) : null;
  // Khung hẹp: hình đứng cạnh công thức, để phần giải thích bên dưới còn đủ chỗ.
  const heroRow =
    isStacked && visualBlock && formulaBlock ? (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)',
          columnGap: space(32),
          alignItems: 'center',
        }}
      >
        {formulaBlock}
        {visualBlock}
      </div>
    ) : (
      <>
        {formulaBlock}
        {isStacked ? visualBlock : null}
      </>
    );
  const focus = (
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap}}>
      <p
        data-prose="true"
        style={{
          margin: 0,
          maxWidth: `${data.formulaLatex ? theme.measureCh : 30}ch`,
          fontSize: statementSize,
          lineHeight: data.formulaLatex ? 1.45 : 1.3,
          textWrap: data.formulaLatex ? 'pretty' : 'balance',
          ...risingStyle(progress(HEADER_FRAMES - 4, 18), space(16)),
        }}
      >
        <TemplateText>{data.statement}</TemplateText>
      </p>
      {heroRow}
      {isStacked && hasAside ? null : conditionBlock}
    </div>
  );

  if (!hasAside) return focus;

  const column: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'start',
    gap,
  };

  if (!isStacked) {
    const aside = (
      <div style={column}>
        {visualBlock}
        {notationBlock}
      </div>
    );
    const {delayFrames, durationFrames} = scene.timing(explanationStart, 12);
    return (
      <FocusInsetFrame
        focus={focus}
        aside={aside}
        ratio={0.4}
        gap={32}
        // Vạch ngăn và phần bên của layout vào sau `delayFrames` 8 khung hình.
        delayFrames={delayFrames - 8}
        durationFrames={durationFrames}
      />
    );
  }

  if (!notationBlock && !conditionBlock) return focus;
  return (
    <div style={column}>
      {focus}
      <div style={{height: Math.max(1, theme.stroke.axis), background: theme.colors.border, opacity: progress(explanationStart, 12)}} />
      <div
        style={{
          ...column,
          gridTemplateColumns: hasTwoColumns && !isStrip ? 'minmax(0, 1.6fr) minmax(0, 1fr)' : 'minmax(0, 1fr)',
          columnGap: space(48),
        }}
      >
        {notationBlock}
        {conditionBlock}
      </div>
    </div>
  );
};

/** Phát biểu định nghĩa, công thức là nhân vật chính, rồi giải thích ký hiệu và nêu điều kiện. */
export const VideoConceptDefinitionScene: React.FC<VideoConceptDefinitionSceneProps> = defineVideoTemplate({
  profile: conceptDefinitionProfile,
  Body,
  stagger: 24,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
