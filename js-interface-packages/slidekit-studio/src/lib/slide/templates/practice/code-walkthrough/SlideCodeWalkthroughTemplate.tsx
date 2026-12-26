'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideCodeBlock } from '../../../../primitives/code/SlideCodeBlock';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { isSparse, SparseStage, SPARSE_MAX_ITEMS } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { BlockLabel, Marker } from '../parts';
import { codeWalkthroughProfile } from './profile';

export type SlideCodeWalkthroughTemplateProps = TemplateProps<'slide', 'code-walkthrough'>;

/** Mã bên trái, từng ý bên phải; bước thứ n nhấn đúng các dòng của ý thứ n. */
function CodeWalkthroughBody({ code, language, codeNotes, filename, complexityNote, headings }: SlideCodeWalkthroughTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const lines = code.split('\n');
  const widest = Math.max(...lines.map((line) => line.length));
  const dense = lines.length > 10 || codeNotes.length > 3;
  /* Cỡ chữ mã co theo dòng dài nhất để khỏi phải cuộn ngang, không dưới 14. */
  const codeSize = Math.max(14, Math.min(lines.length > 11 ? textSizes.code - 2 : dense ? textSizes.code : textSizes.code + 2, Math.floor(540 / (Math.max(widest, 1) * 0.61))));

  /* Mã một hai dòng: khối mã chiếm cả bề ngang, ý giải thích là thẻ lớn bên dưới. */
  if (!complexityNote && lines.length <= SPARSE_MAX_ITEMS && widest <= 48 && isSparse(codeNotes.length, codeNotes.flatMap((note) => [note.title, note.detail]))) {
    return (
      <SparseStage
        label={headings?.codeNotes ?? 'Giải thích'}
        lead={
          <SlideCodeBlock
            code={code}
            language={language}
            title={filename}
            stepHighlightMap={Object.fromEntries(codeNotes.map((note, index) => [index + 1, note.lines]))}
            style={{ fontSize: Math.min(textSizes.code * 2, Math.floor(820 / (Math.max(widest, 1) * 0.61))) }}
          />
        }
        items={codeNotes.map((note) => ({ title: note.title, detail: note.detail }))}
      />
    );
  }

  return (
    <SplitSlideLayout
      ratio={[7, 5]}
      gap={32}
      align="start"
      style={{ height: 'auto' }}
      primary={
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[12] }}>
          <SlideCodeBlock
            code={code}
            language={language}
            title={filename}
            stepHighlightMap={Object.fromEntries(codeNotes.map((note, index) => [index + 1, note.lines]))}
            style={{ fontSize: codeSize }}
          />
        </div>
      }
      secondary={
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 8 : 24] }}>
          <ol aria-label={headings?.codeNotes ?? 'Giải thích'} style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: spacing[dense ? 4 : 24] }}>
            {codeNotes.map((note, index) => (
              <li key={index}>
                <TemplateStep order={index + 1}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: spacing[12] }}>
                    <Marker size={textSizes.label}>{index + 1}</Marker>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: spacing[12], alignItems: 'baseline' }}>
                        {note.title ? <SlideRichMathText content={note.title} lineHeight={1.35} style={{ fontSize: dense ? textSizes.label + 2 : textSizes.body - 2, fontWeight: 600 }} /> : <span />}
                        <span style={{ flexShrink: 0, fontSize: textSizes.caption, fontFamily: theme.fonts.mono, color: colors.textSecondary }}>dòng {note.lines}</span>
                      </div>
                      {note.detail ? <SlideRichMathText content={note.detail} lineHeight={1.45} style={{ fontSize: dense ? textSizes.label : textSizes.label + 2, color: colors.textSecondary }} /> : null}
                    </div>
                  </div>
                </TemplateStep>
              </li>
            ))}
          </ol>
          {complexityNote ? (
            <div style={{ borderTop: `${theme.stroke.emphasis}px solid ${colors.accent}`, paddingTop: spacing[8] }}>
              <BlockLabel accent>{headings?.complexityNote ?? 'Độ phức tạp'}</BlockLabel>
              <SlideRichMathText content={complexityNote} lineHeight={1.45} style={{ fontSize: dense ? textSizes.label + 1 : textSizes.label + 3 }} />
            </div>
          ) : null}
        </div>
      }
    />
  );
}

export const SlideCodeWalkthroughTemplate = defineSlideTemplate(codeWalkthroughProfile, CodeWalkthroughBody);
