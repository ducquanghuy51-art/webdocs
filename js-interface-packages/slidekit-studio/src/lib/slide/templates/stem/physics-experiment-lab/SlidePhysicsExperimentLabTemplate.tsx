'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { DataTableBlock } from '../../../../domains/charts/general/DataTableBlock';
import { ScatterPlotMatrix } from '../../../../domains/charts/general/ScatterPlotMatrix';
import { SlideElectricCircuit } from '../../../../domains/physics';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideCallout } from '../../../../primitives/overlays/SlideCallout';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { StemFigure } from '../parts';
import { physicsExperimentLabProfile } from './profile';

export type SlidePhysicsExperimentLabTemplateProps = TemplateProps<'slide', 'physics-experiment-lab'>;

/** Dụng cụ → số liệu và hình → kết luận (điểm nhấn). */
function PhysicsExperimentLabBody({ conclusion, apparatus, scatterPlot, dataTable, circuit, headings }: SlidePhysicsExperimentLabTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const figures = [
    circuit ? (
      <StemFigure key="circuit" max={560}>
        {(width) => <SlideElectricCircuit {...circuit} width={width} height={Math.max(220, Math.round(width * 0.5))} />}
      </StemFigure>
    ) : null,
    scatterPlot ? (
      /* Đồ thị và bảng số liệu dùng chữ nhỏ; phóng lên để đọc được khi chiếu. */
      <div key="plot" style={{ zoom: 1.4, minWidth: 0, width: '100%', maxWidth: 400, marginInline: 'auto' }}>
        <StemFigure max={400}>
          {(width) => (
            <ScatterPlotMatrix
              {...scatterPlot}
              // Bớt phần đệm của thẻ; một đơn vị hình bằng một px nên chữ trục giữ nguyên cỡ.
              viewSize={{ width: width - 34, height: Math.round((width - 34) * 0.55) }}
              points={scatterPlot.points.map(({ emphasis, ...point }, index) => ({ ...point, id: `p${index}`, highlight: emphasis }))}
            />
          )}
        </StemFigure>
      </div>
    ) : null,
    dataTable ? (
      <div key="table" style={{ zoom: 1.3, minWidth: 0 }}>
      <DataTableBlock
        title={dataTable.title}
        columns={dataTable.columns.map((column) => ({
          ...column,
          label: column.unit ? `${column.label} (${column.unit})` : column.label,
          unit: undefined,
        }))}
        rows={dataTable.rows.map((row) => ({ ...row, cells: { ...row.cells } }))}
      />
      </div>
    ) : null,
  ].filter(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[16] }}>
      {apparatus ? (
        <SlideRichMathText content={apparatus} lineHeight={1.4} style={{ color: colors.textSecondary, fontSize: textSizes.body }} />
      ) : null}
      {figures.length > 1 ? (
        <SplitSlideLayout primary={figures[0]} secondary={<>{figures.slice(1)}</>} align="center" gap={32} style={{ height: 'auto' }} />
      ) : (
        figures[0]
      )}
      <TemplateStep order={1}>
        <SlideCallout title={headings?.conclusion ?? 'Kết luận'} tone="success">
          <SlideRichMathText content={conclusion} lineHeight={1.4} style={{ fontSize: textSizes.body }} />
        </SlideCallout>
      </TemplateStep>
    </div>
  );
}

export const SlidePhysicsExperimentLabTemplate = defineSlideTemplate(physicsExperimentLabProfile, PhysicsExperimentLabBody);
