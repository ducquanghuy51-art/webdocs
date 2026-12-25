import React from 'react';
import {
  spring} from 'remotion';
import {
  ClipWipe,
  Fade,
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';

export interface ReactionSpecies {
  coeff?: string;
  latex: string;
  state?: 's' | 'l' | 'g' | 'aq';
  precipitate?: boolean;
  gas?: boolean;
  oxidationNumber?: string;
}

export interface OxidationStep {
  fromSpeciesIdx: number;
  toSpeciesIdx: number;
  electronDeltaLabel: string;
  multiplier?: string;
}

export interface ChemReactionEquationProps {
  reactants: ReactionSpecies[];
  products: ReactionSpecies[];
  conditionLatex?: string;
  arrowType?: 'forward' | 'reversible' | 'equilibrium' | 'resonance';
  enthalpyLatex?: string;
  oxidationSteps?: OxidationStep[];
  showBalancing?: boolean;
  fontSize?: number;
  accentColor?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
}

export const ChemReactionEquation: React.FC<ChemReactionEquationProps> = ({
  reactants,
  products,
  conditionLatex,
  arrowType = 'forward',
  enthalpyLatex,
  oxidationSteps,
  showBalancing = false,
  fontSize = 52,
  accentColor,
  delayFrames = 0,
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);
  const coeffScale = showBalancing
    ? (reducedMotion ? 1 : spring({
        frame: Math.max(0, localFrame - 24),
        fps,
        config: {damping: 14, stiffness: 150},
      }))
    : 1;

  const isExothermic = Boolean(enthalpyLatex && enthalpyLatex.includes('-'));

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 20,
    fontFamily: theme.fonts.body,
    ...style,
  };

  const renderSpeciesList = (items: ReactionSpecies[], prefix: string) =>
    items.map((item, idx) => (
      <React.Fragment key={`${prefix}-${idx}`}>
        {idx > 0 && (
          <Latex
            latex="+"
            fontSize={fontSize * 0.85}
            color={theme.colors.textSecondary}
          />
        )}
        <span
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
          }}
        >
          {item.oxidationNumber && (
            <Fade delayFrames={delayFrames + 8} inFrames={12}>
              <Latex
                latex={item.oxidationNumber}
                fontSize={Math.round(fontSize * 0.46)}
                color={theme.colors.tones.warning.ink}
              />
            </Fade>
          )}
          <span style={{display: 'inline-flex', alignItems: 'baseline', gap: 5}}>
            {item.coeff && (
              <span
                style={{
                  display: 'inline-block',
                  transform: `scale(${(0.85 + 0.15 * coeffScale).toFixed(3)})`,
                }}
              >
                <Latex
                  latex={item.coeff}
                  fontSize={fontSize}
                  color={showBalancing ? resolvedAccent : theme.colors.textPrimary}
                />
              </span>
            )}
            <Latex
              latex={item.latex}
              fontSize={fontSize}
              color={theme.colors.textPrimary}
            />
            {item.state && (
              <Latex
                latex={`(${item.state})`}
                fontSize={Math.round(fontSize * 0.56)}
                color={theme.colors.textSecondary}
              />
            )}
            {item.precipitate && (
              <Latex
                latex="\downarrow"
                fontSize={Math.round(fontSize * 0.72)}
                color={theme.colors.tones.warning.ink}
              />
            )}
            {item.gas && (
              <Latex
                latex="\uparrow"
                fontSize={Math.round(fontSize * 0.72)}
                color={theme.colors.tones.success.ink}
              />
            )}
          </span>
        </span>
      </React.Fragment>
    ));

  const renderArrow = () => {
    if (arrowType === 'reversible' || arrowType === 'equilibrium') {
      return (
        <svg
          width={116}
          height={34}
          viewBox="0 0 116 34"
          aria-label="Reversible reaction arrow"
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}
        >
          {/* Top forward harpoon */}
          <line x1={6} y1={12} x2={106} y2={12} stroke={resolvedAccent} strokeWidth={3.2} strokeLinecap="round" />
          <polygon points="110,12 93,4 93,12" fill={resolvedAccent} />
          {/* Bottom reverse harpoon */}
          <line x1={10} y1={22} x2={110} y2={22} stroke={resolvedAccent} strokeWidth={3.2} strokeLinecap="round" />
          <polygon points="6,22 23,30 23,22" fill={resolvedAccent} />
        </svg>
      );
    }
    if (arrowType === 'resonance') {
      return (
        <svg
          width={116}
          height={28}
          viewBox="0 0 116 28"
          aria-label="Resonance arrow"
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}
        >
          <line x1={14} y1={14} x2={102} y2={14} stroke={resolvedAccent} strokeWidth={3.6} strokeLinecap="round" />
          <polygon points="112,14 96,6 96,22" fill={resolvedAccent} />
          <polygon points="4,14 20,6 20,22" fill={resolvedAccent} />
        </svg>
      );
    }
    return (
      <svg
        width={110}
        height={28}
        viewBox="0 0 110 28"
        aria-label="Reaction arrow"
        style={{display: 'block', maxWidth: '100%', height: 'auto'}}
      >
        <line
          x1={4}
          y1={14}
          x2={94}
          y2={14}
          stroke={resolvedAccent}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <polygon points="106,14 88,5 88,23" fill={resolvedAccent} />
      </svg>
    );
  };

  return (
    <Fade delayFrames={delayFrames} inFrames={16}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <div style={rowStyle}>
          {renderSpeciesList(reactants, 'r')}

          {/* Reaction arrow with optional condition above */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              margin: '0 8px',
            }}
          >
            {conditionLatex && (
              <Fade delayFrames={delayFrames + 14} inFrames={14}>
                <Latex
                  latex={conditionLatex}
                  fontSize={Math.round(fontSize * 0.55)}
                  color={theme.colors.tones.warning.ink}
                />
              </Fade>
            )}
            <ClipWipe direction="ltr" delayFrames={delayFrames + 10} durationFrames={22}>
              {renderArrow()}
            </ClipWipe>
          </div>

          {renderSpeciesList(products, 'p')}

          {enthalpyLatex && (
            <Fade delayFrames={delayFrames + 22} inFrames={14}>
              <div
                style={{
                  marginLeft: 10,
                  padding: '6px 14px',
                  borderRadius: 10,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1.5px solid ${isExothermic ? theme.colors.tones.danger.ink : theme.colors.accent}`,
                }}
              >
                <Latex
                  latex={enthalpyLatex}
                  fontSize={Math.round(fontSize * 0.58)}
                  color={isExothermic ? theme.colors.tones.danger.ink : theme.colors.accent}
                />
              </div>
            </Fade>
          )}
        </div>

        {/* Redox electron-balance step summary */}
        {oxidationSteps && oxidationSteps.length > 0 && (
          <Fade delayFrames={delayFrames + 24} inFrames={16}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 16,
                padding: '10px 18px',
                borderRadius: 12,
                backgroundColor: theme.colors.surfaceOverlay,
                border: `1.5px solid ${theme.colors.border}`,
              }}
            >
              {oxidationSteps.map((st, sIdx) => {
                const fromSp = reactants[st.fromSpeciesIdx];
                const toSp = products[st.toSpeciesIdx];
                if (!fromSp || !toSp) return null;
                const isOxidation = st.electronDeltaLabel.includes('-');
                const stepCol = isOxidation ? theme.colors.tones.danger.ink : theme.colors.tones.success.ink;
                return (
                  <div
                    key={`ox-${sIdx}`}
                    style={{display: 'flex', alignItems: 'center', gap: 10}}
                  >
                    <Latex
                      latex={`${fromSp.latex} \\xrightarrow{\\;${st.electronDeltaLabel}\\;} ${toSp.latex}`}
                      fontSize={Math.round(fontSize * 0.48)}
                      color={stepCol}
                    />
                    {st.multiplier && (
                      <Latex
                        latex={`(${st.multiplier})`}
                        fontSize={Math.round(fontSize * 0.45)}
                        color={theme.colors.tones.warning.ink}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </Fade>
        )}
      </div>
    </Fade>
  );
};
