'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { computeFastCalcPlot, FastSceneView } from '../../../../compute';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideVariationTable } from '../../../../domains/math';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideLiveFormulaInspector } from '../../../../primitives/signatures/SlideLiveFormulaInspector';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { TemplateStep } from '../../shared/TemplateStep';
import { StemFigure } from '../parts';
import { FunctionPlot } from './FunctionPlot';
import { functionAnalysisProfile } from './profile';

export type SlideFunctionAnalysisTemplateProps = TemplateProps<'slide', 'function-analysis'>;

/** Công thức → hình (bảng biến thiên hoặc đồ thị). Điểm nhấn: hình. */
function FunctionAnalysisBody({
  variationTable,
  plot,
  fastCalcExpression,
  equationNumber,
  formulaParts,
  formulaTerms = [],
  title,
}: SlideFunctionAnalysisTemplateProps) {
  const theme = useSlideTheme();
  const { spacing, textSizes } = theme;

  const formula = formulaParts?.length ? (
    formulaTerms.length > 0 ? (
      // Bộ giải phẫu công thức dùng chữ nhỏ; phóng lên để đọc được khi chiếu.
      <div style={{ zoom: formulaTerms.length > 2 && variationTable ? 1.15 : 1.25 }}>
      <SlideLiveFormulaInspector
        parts={[...formulaParts]}
        terms={formulaTerms.map((term) => ({
          id: term.id,
          symbolLatex: term.symbolLatex,
          label: term.title,
          description: term.detail,
          colorIndex: term.seriesIndex ? term.seriesIndex - 1 : undefined,
        }))}
        equationTag={equationNumber}
        stepSync
      />
      </div>
    ) : (
      <FitMath
        latex={formulaParts.map((part) => part.latex).join('')}
        fontSize={Math.round(textSizes.title * 0.9)}
        equationNumber={equationNumber}
      />
    )
  ) : null;

  const curve = plot ? (
    <StemFigure max={640}>
      {(width) =>
        fastCalcExpression ? (
          <FastSceneView
            ariaLabel={title}
            svg={computeFastCalcPlot({
              expression: fastCalcExpression,
              width,
              height: Math.round(width * 0.6),
              bounds: { xMin: plot.xMin, xMax: plot.xMax, yMin: plot.yMin, yMax: plot.yMax },
              integralRange: plot.integralRange ? [...plot.integralRange] : undefined,
              theme: theme.id,
            }).svg}
          />
        ) : (
          <FunctionPlot plot={plot} width={width} height={Math.round(width * 0.6)} label={title} />
        )
      }
    </StemFigure>
  ) : fastCalcExpression ? (
    <StemFigure max={640}>
      {(width) => (
        <FastSceneView
          ariaLabel={title}
          svg={computeFastCalcPlot({ expression: fastCalcExpression, width, height: Math.round(width * 0.6), theme: theme.id }).svg}
        />
      )}
    </StemFigure>
  ) : null;

  const table = variationTable ? (
    <StemFigure max={880}>{(width) => <SlideVariationTable {...variationTable} width={width} />}</StemFigure>
  ) : null;

  const figure =
    curve && table ? (
      <SplitSlideLayout primary={curve} secondary={table} align="center" gap={24} style={{ height: 'auto' }} />
    ) : (
      (curve ?? table)
    );

  /** Đồ thị đứng cạnh phần giải phẫu công thức; bảng biến thiên cần cả bề rộng nên nằm dưới công thức. */
  if (curve && !table && formula) {
    return (
      <SplitSlideLayout
        primary={curve}
        secondary={<TemplateStep order={1}>{formula}</TemplateStep>}
        align="center"
        style={{ height: 'auto' }}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[24] }}>
      {formula}
      {figure}
    </div>
  );
}

export const SlideFunctionAnalysisTemplate = defineSlideTemplate(functionAnalysisProfile, FunctionAnalysisBody);
