import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { StaticFrameProvider } from '@lib/core';
import { CANONICAL_TEMPLATE_PURPOSES } from '@webdocs/domain-visuals/schemas';
import {
  CANONICAL_THEME_IDS,
  VIDEO_CANONICAL_THEMES,
  VIDEO_TEMPLATE_REGISTRY,
  VideoChapterIndex,
  VideoCompilerError,
  VideoProgressTrack,
  VideoSequenceFlow,
  CanonicalVideoThemeProvider,
  VideoTimelineControls,
  compileVideoScript,
  getVideoTemplateByPurpose,
  getVideoTemplatesByGroup,
  parseVideoSceneTimeline,
  resolveVideoScriptAssets,
  resolveVideoTheme,
} from '@lib/video';

const VIDEO_LIB_ROOT = path.resolve(process.cwd(), 'src', 'lib', 'video');

function walkFiles(dir: string, ext: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'dist' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, ext));
    } else if (entry.name.endsWith(ext) && !entry.name.endsWith('.d.ts')) {
      out.push(full);
    }
  }
  return out;
}

describe('Slot 6 Video Catalog & Symmetry Contracts', () => {
  it('exposes all 4 canonical themes and resolves theme inputs cleanly', () => {
    expect(CANONICAL_THEME_IDS).toEqual([
      'editorial',
      'modern',
      'blueprint',
      'chalkboard',
    ]);
    for (const id of CANONICAL_THEME_IDS) {
      expect(VIDEO_CANONICAL_THEMES[id]).toBeDefined();
      expect(resolveVideoTheme(id).colors.background).toBe(
        VIDEO_CANONICAL_THEMES[id].colors.background,
      );
    }
    expect(resolveVideoTheme().colors.background).toBe(
      VIDEO_CANONICAL_THEMES.modern.colors.background,
    );
  });

  it('registers and SSR-renders all 28 canonical Video*Scene templates across 5 groups', () => {
    expect(VIDEO_TEMPLATE_REGISTRY).toHaveLength(28);
    expect(getVideoTemplatesByGroup('opening')).toHaveLength(4);
    expect(getVideoTemplatesByGroup('theory')).toHaveLength(6);
    expect(getVideoTemplatesByGroup('analysis')).toHaveLength(6);
    expect(getVideoTemplatesByGroup('practice')).toHaveLength(6);
    expect(getVideoTemplatesByGroup('stem')).toHaveLength(6);

    for (const spec of CANONICAL_TEMPLATE_PURPOSES) {
      const entry = getVideoTemplateByPurpose(spec.id);
      expect(entry, `Missing registry entry for ${spec.id}`).toBeDefined();
      const SceneComponent = entry!.component;
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={20} fps={30}>
          <CanonicalVideoThemeProvider theme="chalkboard">
            <SceneComponent title={spec.labelVi} />
          </CanonicalVideoThemeProvider>
        </StaticFrameProvider>,
      );
      expect(html).toContain(`data-video-scene-purpose="${spec.id}"`);
      expect(html).toContain(spec.labelVi.replace(/&/g, '&amp;'));
    }
  });

  it('renders VideoSequenceFlow, VideoTimelineControls, VideoProgressTrack, and VideoChapterIndex', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={45} fps={30} durationInFrames={180}>
        <CanonicalVideoThemeProvider theme="blueprint">
          <VideoSequenceFlow>
            <div>Beat 1</div>
            <div>Beat 2</div>
          </VideoSequenceFlow>
          <VideoTimelineControls label="Demo Timeline" />
          <VideoProgressTrack
            chapters={[
              { id: 'c1', label: 'Intro', startFrame: 0 },
              { id: 'c2', label: 'Proof', startFrame: 45 },
            ]}
          />
          <VideoChapterIndex
            activeChapterId="c2"
            chapters={[
              { id: 'c1', title: 'Intro', startFrame: 0 },
              { id: 'c2', title: 'Proof', startFrame: 45 },
            ]}
          />
        </CanonicalVideoThemeProvider>
      </StaticFrameProvider>,
    );
    expect(html).toContain('data-video-sequence-flow="column"');
    expect(html).toContain('data-video-timeline-controls="true"');
    expect(html).toContain('data-video-progress-track="bottom"');
    expect(html).toContain('data-video-chapter-index="true"');
  });

  it('compiles video scripts, parses timelines, resolves assets, and throws VideoCompilerError on invalid input', () => {
    const timeline = compileVideoScript({
      title: 'Tích phân xác định',
      fps: 30,
      theme: 'editorial',
      scenes: [
        {
          id: 'intro',
          purpose: 'lesson-intro',
          durationSec: 2,
          assets: [{ kind: 'image', src: 'cover.png' }],
        },
        {
          id: 'proof',
          purpose: 'theorem-proof',
          durationFrames: 90,
          assets: [{ kind: 'compute', src: 'fastcalc:integral' }],
        },
      ],
    });
    expect(timeline.totalFrames).toBe(150);
    expect(timeline.scenes[0].startFrame).toBe(0);
    expect(timeline.scenes[1].startFrame).toBe(60);

    const parsed = parseVideoSceneTimeline(
      [{ id: 's1', purpose: 'closing-qa', durationSec: 3 }],
      30,
    );
    expect(parsed.totalFrames).toBe(90);

    const manifest = resolveVideoScriptAssets(timeline, '/media');
    expect(manifest.images).toHaveLength(1);
    expect(manifest.images[0].resolvedPath).toBe('/media/cover.png');
    expect(manifest.computeRefs).toHaveLength(1);
    expect(manifest.missing).toHaveLength(0);

    expect(() =>
      compileVideoScript({ title: '', scenes: [] }),
    ).toThrow(VideoCompilerError);
  });

  it('enforces strict 5-group structure, zero export *, and Wave 3 component contract in src/lib/video/', () => {
    const rootEntries = fs
      .readdirSync(VIDEO_LIB_ROOT)
      .filter((name) => name !== 'dist')
      .sort();
    expect(rootEntries).toEqual([
      'compiler',
      'index.ts',
      'navigation',
      'stage',
      'templates',
      'themes',
    ]);

    const indexFiles = walkFiles(VIDEO_LIB_ROOT, 'index.ts').filter(
      (f) => path.basename(f) === 'index.ts',
    );
    for (const idxFile of indexFiles) {
      const content = fs.readFileSync(idxFile, 'utf8');
      expect(content, `${idxFile} must not use export *`).not.toMatch(
        /\bexport\s+\*/,
      );
    }

    const tsxFiles = walkFiles(VIDEO_LIB_ROOT, '.tsx');
    expect(tsxFiles.length).toBeGreaterThanOrEqual(38);
    for (const filePath of tsxFiles) {
      const name = path.basename(filePath, '.tsx');
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content, `${filePath} must export ${name}Props`).toMatch(
        new RegExp(`export\\s+(interface|type)\\s+${name}Props\\b`),
      );
      expect(content, `${filePath} must export const ${name}: React.FC`).toMatch(
        new RegExp(`export\\s+const\\s+${name}\\s*:\\s*React\\.FC\\b`),
      );
    }
  });

  it('drives deterministic frame progression and progress bar width across Video*Scene templates', () => {
    const Agenda = getVideoTemplateByPurpose('agenda-roadmap')!.component;
    const html0 = renderToStaticMarkup(
      <StaticFrameProvider frame={0} fps={30} durationInFrames={100}>
        <CanonicalVideoThemeProvider theme="modern">
          <Agenda title="Lộ trình" />
        </CanonicalVideoThemeProvider>
      </StaticFrameProvider>,
    );
    const html50 = renderToStaticMarkup(
      <StaticFrameProvider frame={50} fps={30} durationInFrames={100}>
        <CanonicalVideoThemeProvider theme="modern">
          <Agenda title="Lộ trình" />
        </CanonicalVideoThemeProvider>
      </StaticFrameProvider>,
    );
    expect(html0).toContain('data-video-scene-progress="true"');
    expect(html0).toContain('width:0%');
    expect(html50).toContain('width:50%');
    expect(html0).not.toBe(html50);
  });
});
