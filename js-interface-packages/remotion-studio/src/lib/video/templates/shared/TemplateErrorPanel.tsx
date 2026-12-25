import React from 'react';
import type {ContractIssue} from '@webdocs/scene-renderer/theme';
import {computeStageType} from '../../../layouts/math/layoutMath';
import {resolveSpacing, useVideoTheme} from '@lib/core';
import {useStageContext} from '../../stage/shell/VideoStageLayout';

export interface TemplateErrorPanelProps {
  /** Tên thẻ template, ví dụ `VideoConceptDefinitionScene`. */
  component: string;
  issues: readonly ContractIssue[];
}

const MAX_SHOWN = 6;

/** Thay cho cảnh khi dữ liệu sai: nêu trường nào sai và sai thế nào. */
export const TemplateErrorPanel: React.FC<TemplateErrorPanelProps> = ({component, issues}) => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const type = computeStageType(stage.width, stage.height, theme.textSizes);
  const space = (step: 8 | 16 | 32 | 64) => resolveSpacing(theme, step, 'standard', type.unit);
  const rest = issues.length - MAX_SHOWN;
  return (
    <div
      role="alert"
      data-template-error={component}
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: space(64),
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: space(32),
        fontFamily: theme.fonts.body,
        fontSize: type.body,
        lineHeight: theme.lineHeights.body,
        color: theme.colors.textPrimary,
      }}
    >
      <div>
        <div style={{fontSize: type.subtitle, fontWeight: 600, color: theme.colors.tones.danger.ink}}>
          Dữ liệu của cảnh chưa đúng
        </div>
        <div style={{fontFamily: theme.fonts.mono, fontSize: type.label, color: theme.colors.textSecondary}}>
          {component}
        </div>
      </div>
      <ul style={{margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: space(16)}}>
        {issues.slice(0, MAX_SHOWN).map((issue) => (
          <li key={`${issue.path} ${issue.message}`}>
            <span style={{fontFamily: theme.fonts.mono, fontWeight: 600}}>{issue.path}</span>
            <br />
            {issue.message}
          </li>
        ))}
        {rest > 0 ? <li>Còn {rest} lỗi khác.</li> : null}
      </ul>
    </div>
  );
};
