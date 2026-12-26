import React from 'react';
import { StaticFrameProvider, VideoThemeProvider } from '@lib/core';
import {
  VIDEO_TEMPLATE_REGISTRY,
  type CanonicalThemeId,
} from '@lib/video';

const VALID_THEMES: ReadonlyArray<CanonicalThemeId> = [
  'modern',
  'editorial',
  'blueprint',
  'chalkboard',
];

export const TemplateGeometryAuditHarness: React.FC = () => {
  const params = new URLSearchParams(window.location.search);
  const target = params.get('auditTemplate') ?? 'matrix';
  const rawTheme = (params.get('theme') ?? 'modern') as CanonicalThemeId;
  const themeId: CanonicalThemeId = VALID_THEMES.includes(rawTheme) ? rawTheme : 'modern';
  const w = Math.max(320, Number(params.get('w')) || 1280);
  const h = Math.max(320, Number(params.get('h')) || 720);

  const items =
    target === 'matrix'
      ? VIDEO_TEMPLATE_REGISTRY
      : VIDEO_TEMPLATE_REGISTRY.filter((entry) => entry.purpose === target);

  return (
    <div
      data-audit-root="true"
      data-audit-theme={themeId}
      data-audit-width={w}
      data-audit-height={h}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        padding: 16,
        backgroundColor: '#111827',
        minHeight: '100vh',
        boxSizing: 'border-box',
      }}
    >
      {items.map((entry) => {
        const SceneComponent = entry.component;
        return (
          <div
            key={entry.purpose}
            data-audit-template={entry.purpose}
            style={{
              width: w,
              height: h,
              position: 'relative',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <StaticFrameProvider
              frame={60}
              fps={30}
              durationInFrames={120}
              width={w}
              height={h}
            >
              <VideoThemeProvider theme={themeId}>
                <SceneComponent {...entry.profile.samples.typical} />
              </VideoThemeProvider>
            </StaticFrameProvider>
          </div>
        );
      })}
    </div>
  );
};
