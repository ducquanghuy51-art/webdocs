'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideArchitectureNodeCanvas } from '../../../../primitives/signatures/SlideArchitectureNodeCanvas';
import { useSlideStep } from '../../../../core/state/StepContext';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts } from '../../opening/content';
import { isSparse, SparseStage } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { BlockLabel, Marker } from '../parts';
import { systemArchitectureProfile } from './profile';

export type SlideSystemArchitectureTemplateProps = TemplateProps<'slide', 'system-architecture'>;

/** Có `nodes` thì vẽ sơ đồ khối, mỗi tầng một cột; không thì xếp các tầng thành dải. */
function SystemArchitectureBody({ layers, specs = [], nodes = [], edges = [], terminalEntries = [], headings }: SlideSystemArchitectureTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const { printMode } = useSlideStep();
  const tiers = layers.map((entry) => ({
    ...contentParts(entry),
    metric: typeof entry === 'string' ? undefined : entry.metric,
    emphasis: typeof entry !== 'string' && Boolean(entry.emphasis),
  }));
  const dense = tiers.length > 3;
  const side = specs.length > 0 || terminalEntries.length > 0;

  if (!side && nodes.length === 0 && isSparse(tiers.length, tiers.flatMap((tier) => [tier.title, tier.detail, tier.metric]))) {
    return (
      <SparseStage
        label={headings?.layers ?? 'Các tầng'}
        connector="⇄"
        items={tiers.map((tier, index) => ({ mark: tiers.length > 1 ? index + 1 : undefined, title: tier.title, detail: tier.detail, extra: tier.metric }))}
      />
    );
  }

  const captions = tiers.some((tier) => tier.detail || tier.metric);
  const diagram = nodes.length > 0 ? (
    <div style={{ width: '100%', maxWidth: side ? 740 : undefined, margin: '0 auto' }}>
      <SlideArchitectureNodeCanvas
        layerLabels={tiers.map((tier) => tier.title)}
        nodes={nodes.map((node) => ({ id: node.id, layer: node.layer, label: node.title ?? node.detail ?? node.id, subtitle: node.title ? node.detail : undefined, accent: node.emphasis }))}
        edges={edges.map((edge, index) => ({ ...edge, id: `${edge.from}-${edge.to}-${index}` }))}
        stepSync
        printMode={printMode}
      />
      {captions ? (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${tiers.length}, minmax(0, 1fr))`, gap: spacing[12], marginTop: spacing[4] }}>
          {tiers.map((tier, index) => (
            <div key={index} style={{ fontSize: textSizes.label, textAlign: 'center', color: colors.textSecondary }}>
              {tier.detail ? <SlideRichMathText content={tier.detail} lineHeight={1.4} align="center" /> : null}
              {tier.metric}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  ) : (
    <ol aria-label={headings?.layers ?? 'Các tầng'} style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: spacing[dense ? 8 : 16] }}>
      {tiers.map((tier, index) => (
        <li key={index}>
          <TemplateStep order={index + 1}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'max-content minmax(0, 3fr) minmax(0, 7fr) max-content',
                alignItems: 'center',
                gap: spacing[16],
                backgroundColor: colors.surface,
                borderRadius: theme.radius.md,
                borderLeft: `${tier.emphasis ? theme.stroke.emphasis * 2 : theme.stroke.grid}px solid ${tier.emphasis ? colors.accent : colors.borderStrong}`,
                padding: `${spacing[dense ? 8 : 16]}px ${spacing[16]}px`,
              }}
            >
              <Marker size={textSizes.label}>{index + 1}</Marker>
              <SlideRichMathText content={tier.title} lineHeight={1.35} style={{ fontSize: dense ? textSizes.label + 4 : textSizes.subtitle, fontWeight: 600 }} />
              <SlideRichMathText content={tier.detail ?? ''} lineHeight={1.4} style={{ fontSize: dense ? textSizes.label + 1 : textSizes.body - 2, color: colors.textSecondary }} />
              <span style={{ fontSize: textSizes.label, fontFamily: theme.fonts.mono, color: colors.textSecondary }}>{tier.metric}</span>
            </div>
          </TemplateStep>
        </li>
      ))}
    </ol>
  );

  if (!side) return diagram;

  /* Bảng và nhật ký viết bằng cỡ chữ của theme: khối dựng sẵn có chữ nhỏ hơn sàn khi chiếu. */
  const rule = `${theme.stroke.grid}px solid ${colors.border}`;
  const small = { fontSize: textSizes.label, lineHeight: 1.45 } as const;
  const inks = { command: colors.textPrimary, stdout: colors.textSecondary, stderr: theme.colors.tones.danger.ink, success: theme.colors.tones.success.ink, info: theme.colors.tones.info.ink };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[8] }}>
      {diagram}
      <TemplateStep order={layers.length}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${specs.length && terminalEntries.length ? 2 : 1}, minmax(0, 1fr))`, gap: spacing[32], alignItems: 'start' }}>
          {specs.length > 0 ? (
            <div>
              <BlockLabel>{headings?.specs ?? 'Thông số'}</BlockLabel>
              <dl style={{ margin: `${spacing[4]}px 0 0` }}>
                {specs.map((spec, index) => (
                  <div key={index} style={{ ...small, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: spacing[12], borderTop: rule, padding: `0`, fontWeight: spec.emphasis ? 600 : 400 }}>
                    <dt style={{ minWidth: 0 }}>
                      {spec.badge ? <span style={{ marginRight: spacing[8], color: colors.accent, fontWeight: 600 }}>{spec.badge}</span> : null}
                      {spec.label}
                      {spec.detail ? <span style={{ color: colors.textSecondary }}> · {spec.detail}</span> : null}
                    </dt>
                    <dd style={{ margin: 0, flexShrink: 0, fontFamily: theme.fonts.mono }}>
                      {spec.value}
                      {spec.unit ? ` ${spec.unit}` : ''}
                      {spec.tolerance ? <span style={{ color: colors.textSecondary }}> ({spec.tolerance})</span> : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          {terminalEntries.length > 0 ? (
            <div>
              <BlockLabel>{headings?.terminalEntries ?? 'Nhật ký lệnh'}</BlockLabel>
              <div style={{ ...small, marginTop: spacing[4], padding: `${spacing[8]}px ${spacing[12]}px`, borderRadius: theme.radius.md, backgroundColor: colors.codeBackground, fontFamily: theme.fonts.mono }}>
                {terminalEntries.map((entry, index) => (
                  <div key={index} style={{ color: inks[entry.kind], whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                    {entry.kind === 'command' ? `${entry.prompt ?? '$'} ` : ''}
                    {entry.text}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </TemplateStep>
    </div>
  );
}

export const SlideSystemArchitectureTemplate = defineSlideTemplate(systemArchitectureProfile, SystemArchitectureBody);
