import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import { MonitorPlay, Square } from 'lucide-react';
import {
  DOMAIN_CATALOG_METADATA,
  type DomainCatalogItem,
} from '@webdocs/domain-visuals/catalog';
import type { CoreRendererDomain } from '@webdocs/domain-visuals/renderers';
import type { StudioWorkbenchItem } from '@webdocs/studio-shell';
import { StaticFrameProvider, VideoThemeProvider, type VideoTheme } from '@lib/core';
import { VideoCoreRendererShell } from '../../lib/domains/shared/VideoCoreRendererShell';
import {
  VIDEO_BLUEPRINT_THEME,
  VIDEO_CHALKBOARD_THEME,
  VIDEO_EDITORIAL_THEME,
  VIDEO_MODERN_THEME,
} from '../../lib/video/themes';
import type { ShowcaseAspectId, ShowcaseThemeId } from '../showcase/components/FocusStageView';

const VIDEO_THEME_BY_ID: Record<ShowcaseThemeId, VideoTheme> = {
  editorial: VIDEO_EDITORIAL_THEME,
  modern: VIDEO_MODERN_THEME,
  blueprint: VIDEO_BLUEPRINT_THEME,
  chalkboard: VIDEO_CHALKBOARD_THEME,
};

const ASPECT_DIM: Record<ShowcaseAspectId, { w: number; h: number }> = {
  '16:9': { w: 1920, h: 1080 },
  '9:16': { w: 1080, h: 1920 },
  '4:5': { w: 1080, h: 1350 },
  '1:1': { w: 1080, h: 1080 },
};

export const CANONICAL_DOMAIN_META_BY_ID: ReadonlyMap<string, DomainCatalogItem> = new Map(
  DOMAIN_CATALOG_METADATA.map((item) => [item.id, item]),
);

export const CANONICAL_DOMAIN_SUBJECT_CHIPS = [
  { id: 'all', label: 'Tất cả', count: DOMAIN_CATALOG_METADATA.length },
  {
    id: 'math',
    label: 'Toán',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'math').length,
  },
  {
    id: 'charts',
    label: 'Thống kê',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'charts').length,
  },
  {
    id: 'physics',
    label: 'Vật lý',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'physics').length,
  },
  {
    id: 'chemistry',
    label: 'Hóa học',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'chemistry').length,
  },
  {
    id: 'code',
    label: 'Mã nguồn',
    count: DOMAIN_CATALOG_METADATA.filter((d) => d.domain === 'code').length,
  },
] as const;

export const CANONICAL_DOMAIN_PACKAGE_OPTIONS = [
  { id: 'all', label: 'Mọi gói js-compute' },
  ...Array.from(
    new Set(DOMAIN_CATALOG_METADATA.flatMap((d) => d.computePackages)),
  )
    .sort()
    .map((pkg) => ({ id: pkg, label: pkg })),
] as const;

export function buildVideoDomainSnippet(item: DomainCatalogItem): string {
  const componentName = `Video${item.baseName}`;
  return [
    `import { ${componentName} } from '@lib/domains';`,
    ``,
    `<${componentName}`,
    `  {...${JSON.stringify(item.defaultProps, null, 2).replace(/\n/g, '\n  ')}}`,
    `/>`,
  ].join('\n');
}

export function filterCanonicalDomains(
  subject: 'all' | CoreRendererDomain,
  computePkg: string,
  query: string,
): readonly DomainCatalogItem[] {
  const q = query.trim().toLowerCase();
  return DOMAIN_CATALOG_METADATA.filter((item) => {
    if (subject !== 'all' && item.domain !== subject) return false;
    if (computePkg !== 'all' && !item.computePackages.includes(computePkg)) return false;
    if (!q) return true;
    const hay = `${item.id} Video${item.baseName} ${item.titleVi} ${item.descriptionVi} ${item.computePackages.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });
}

export function toVideoDomainWorkbenchItem(item: DomainCatalogItem): StudioWorkbenchItem {
  return {
    id: item.id,
    name: `Video${item.baseName}`,
    title: item.titleVi,
    description: item.descriptionVi,
    categoryLabel: item.domainLabelVi,
    slot: 'domains',
    syncTier: 'synced-100',
    syncNote: `Đồng bộ 1-1 với Slide${item.baseName} & Book${item.baseName} qua @webdocs/domain-visuals.`,
    badges: [...item.computePackages],
  };
}

const DOMAIN_VIDEO_FPS = 30;
const DOMAIN_VIDEO_DURATION_FRAMES = 90;
const DOMAIN_VIDEO_REVEAL_FRAMES = 45;

const STAGE_SCALE_BY_ASPECT: Record<ShowcaseAspectId, number> = {
  '16:9': 2.1,
  '9:16': 1.55,
  '4:5': 1.65,
  '1:1': 1.65,
};

export const CanonicalVideoDomainPreview: React.FC<{
  readonly item: DomainCatalogItem;
  readonly themeId: ShowcaseThemeId;
  readonly aspect?: ShowcaseAspectId;
  readonly jsonOverride?: string | null;
  readonly frame?: number;
}> = ({ item, themeId, aspect = '16:9', jsonOverride, frame = 45 }) => {
  const [mode, setMode] = useState<'player' | 'static'>('player');
  const [staticFrame, setStaticFrame] = useState<number>(frame);

  const theme = VIDEO_THEME_BY_ID[themeId] ?? VIDEO_EDITORIAL_THEME;
  const dim = ASPECT_DIM[aspect] ?? ASPECT_DIM['16:9'];
  const stageScale = STAGE_SCALE_BY_ASPECT[aspect] ?? 2.1;

  const data = useMemo<Record<string, unknown>>(() => {
    if (!jsonOverride) return item.defaultProps;
    try {
      const parsed = JSON.parse(jsonOverride);
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // Fallback to default props on invalid JSON
    }
    return item.defaultProps;
  }, [item.defaultProps, jsonOverride]);

  const shellAspect: '16:9' | '9:16' = aspect === '9:16' || aspect === '4:5' ? '9:16' : '16:9';
  const clampedFrame = Math.min(Math.max(0, staticFrame), DOMAIN_VIDEO_DURATION_FRAMES - 1);

  const makeComposition = (scale: number): React.FC => {
    const Comp: React.FC = () => (
      <VideoThemeProvider theme={theme}>
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: scale === 1 ? 20 : 0,
            boxSizing: 'border-box',
            background: theme.colors.background,
            color: theme.colors.textPrimary,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              maxWidth: '100%',
              maxHeight: '100%',
              ...(scale !== 1
                ? {
                    transform: `scale(${scale})`,
                    transformOrigin: 'center center',
                  }
                : {}),
            }}
          >
            <VideoCoreRendererShell
              component={item.id}
              data={data}
              theme={themeId}
              aspectRatio={shellAspect}
              startFrame={0}
              durationFrames={DOMAIN_VIDEO_REVEAL_FRAMES}
            />
          </div>
        </div>
      </VideoThemeProvider>
    );
    return Comp;
  };

  const DomainVideoComposition = useMemo(
    () => makeComposition(stageScale),
    [data, item.id, shellAspect, stageScale, theme, themeId],
  );
  const DomainStaticComposition = useMemo(
    () => makeComposition(1),
    [data, item.id, shellAspect, theme, themeId],
  );

  const maxPreviewWidth = aspect === '9:16' ? 380 : aspect === '4:5' ? 480 : 760;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          fontSize: 12,
        }}
      >
        <div
          role="group"
          aria-label="Chế độ xem trước"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: 3,
            borderRadius: 8,
            border: '1px solid #cbd5e1',
            background: '#f1f5f9',
            gap: 2,
          }}
        >
          <button
            type="button"
            onClick={() => setMode('player')}
            style={{
              height: 26,
              padding: '0 10px',
              borderRadius: 6,
              border: 'none',
              cursor: 'pointer',
              fontSize: 11.5,
              fontWeight: mode === 'player' ? 600 : 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: mode === 'player' ? '#0f172a' : 'transparent',
              color: mode === 'player' ? '#ffffff' : '#475569',
              transition: 'background 150ms ease, color 150ms ease',
            }}
          >
            <MonitorPlay size={13} />
            <span>Video Player</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('static')}
            style={{
              height: 26,
              padding: '0 10px',
              borderRadius: 6,
              border: 'none',
              cursor: 'pointer',
              fontSize: 11.5,
              fontWeight: mode === 'static' ? 600 : 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: mode === 'static' ? '#0f172a' : 'transparent',
              color: mode === 'static' ? '#ffffff' : '#475569',
              transition: 'background 150ms ease, color 150ms ease',
            }}
          >
            <Square size={12} />
            <span>Frame tĩnh</span>
          </button>
        </div>

        <span
          style={{
            fontSize: 11.5,
            color: 'var(--ws-ink-muted)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {dim.w}×{dim.h} · {DOMAIN_VIDEO_FPS} fps · {(DOMAIN_VIDEO_DURATION_FRAMES / DOMAIN_VIDEO_FPS).toFixed(1)}s
          {mode === 'static' ? ` · frame ${clampedFrame}/${DOMAIN_VIDEO_DURATION_FRAMES - 1}` : ' · Auto-loop'}
        </span>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: maxPreviewWidth,
          margin: '0 auto',
          borderRadius: 12,
          overflow: 'hidden',
          border: `1px solid ${theme.colors.border}`,
          background: theme.colors.background,
          boxShadow: '0 8px 24px rgba(15, 23, 42, 0.12)',
        }}
      >
        {mode === 'player' ? (
          <Player
            key={`${item.id}-${themeId}-${aspect}-${jsonOverride ? 'custom' : 'default'}`}
            component={DomainVideoComposition}
            durationInFrames={DOMAIN_VIDEO_DURATION_FRAMES}
            compositionWidth={dim.w}
            compositionHeight={dim.h}
            fps={DOMAIN_VIDEO_FPS}
            initialFrame={0}
            autoPlay
            controls
            loop
            style={{ width: '100%', aspectRatio: `${dim.w} / ${dim.h}` }}
          />
        ) : (
          <div style={{ width: '100%', aspectRatio: `${dim.w} / ${dim.h}`, overflow: 'hidden' }}>
            <StaticFrameProvider frame={clampedFrame} width={dim.w} height={dim.h} fps={DOMAIN_VIDEO_FPS}>
              <DomainStaticComposition />
            </StaticFrameProvider>
          </div>
        )}
      </div>

      {mode === 'static' ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            maxWidth: maxPreviewWidth,
            width: '100%',
            margin: '0 auto',
            fontSize: 11.5,
          }}
        >
          <span style={{ color: 'var(--ws-ink-muted)', whiteSpace: 'nowrap' }}>Frame</span>
          <input
            type="range"
            min={0}
            max={DOMAIN_VIDEO_DURATION_FRAMES - 1}
            value={clampedFrame}
            onChange={(e) => setStaticFrame(Number(e.target.value))}
            style={{ flex: 1 }}
          />
          <span style={{ fontVariantNumeric: 'tabular-nums', minWidth: 34, textAlign: 'right' }}>
            {clampedFrame}
          </span>
        </div>
      ) : null}
    </div>
  );
};
