import React from 'react';
import {interpolate} from 'remotion';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {Latex} from '@lib/primitives';
import type {DerivationStep} from '@lib/math';

/** Đổi kết quả kiểm tra số thành chữ cho người xem. */
export const yesNo = (value: boolean): string => (value ? 'đúng' : 'sai');

export interface ProofSceneProps {
  title: string;
  figure: React.ReactNode;
  steps: readonly DerivationStep[];
  verdict: React.ReactNode;
}

const reveal = (frame: number, delay: number) =>
  interpolate(frame - delay, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/**
 * Bố cục chung cho video chứng minh hình học HSG và Olympiad: hình lớn bên trái
 * (bên trên khi khung dọc), các bước và kết luận bên phải, cỡ chữ đọc được trên điện thoại.
 * Hình nên khai báo khung 760×640 để nhãn được phóng to cùng hình.
 */
export const ProofScene: React.FC<ProofSceneProps> = ({title, figure, steps, verdict}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {width, height} = useSafeVideoConfig();
  const portrait = height > width;
  const unit = Math.min(width, height) / 1080;

  return (
    <div style={{width: '100%', height: '100%', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', padding: `${36 * unit}px ${48 * unit}px`, gap: 20 * unit, fontFamily: theme.fonts.body, color: theme.colors.textPrimary}}>
      <div style={{fontFamily: theme.fonts.display, fontSize: 48 * unit, fontWeight: theme.fonts.displayWeight, lineHeight: 1.2, opacity: reveal(frame, 0)}}>{title}</div>
      <div style={{flex: 1, minHeight: 0, display: 'flex', flexDirection: portrait ? 'column' : 'row', gap: 32 * unit}}>
        <div data-proof-figure style={{flex: portrait ? '1 1 0' : '1.3 1 0', minWidth: 0, minHeight: 0, opacity: reveal(frame, 0)}}>
          <style>{'[data-proof-figure] svg[aria-label] {width: 100% !important; height: 100% !important; overflow: visible}'}</style>
          {figure}
        </div>
        <div style={{flex: portrait ? '0 0 auto' : '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 26 * unit}}>
          {steps.map((step) => (
            <div key={step.id} style={{borderLeft: `${5 * unit}px solid ${step.accent === 'result' ? theme.colors.accent : theme.colors.border}`, paddingLeft: 20 * unit, opacity: reveal(frame, step.delayFrames ?? 0)}}>
              <div style={{lineHeight: 1.45}}>
                <Latex latex={[step.left, step.relation, step.right].filter(Boolean).join(' ').replace(/\\text\{(?=\p{L})/gu, '\\text{ ')} fontSize={36 * unit} color={step.accent === 'result' ? theme.colors.accent : theme.colors.textPrimary} />
              </div>
              {step.note && <div style={{fontSize: 29 * unit, lineHeight: 1.35, color: theme.colors.textSecondary}}>{step.note}</div>}
            </div>
          ))}
          <div style={{padding: `${16 * unit}px ${22 * unit}px`, borderRadius: 14 * unit, border: `2px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, fontSize: 31 * unit, lineHeight: 1.45, color: theme.colors.tones.success.ink, fontWeight: 700, opacity: reveal(frame, 76)}}>
            {verdict}
          </div>
        </div>
      </div>
    </div>
  );
};
