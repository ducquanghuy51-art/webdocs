import type { CanonicalThemeId } from '@webdocs/scene-renderer';
import { VideoCompilerError } from '../cli/VideoCompilerError';

export interface VideoScriptSceneInput {
  id: string;
  purpose: string;
  title?: string;
  durationSec?: number;
  durationFrames?: number;
  assets?: ReadonlyArray<{
    kind: 'image' | 'audio' | 'compute';
    src: string;
  }>;
  props?: Record<string, unknown>;
}

export interface VideoScriptDocument {
  title: string;
  fps?: number;
  theme?: CanonicalThemeId;
  scenes: ReadonlyArray<VideoScriptSceneInput>;
  file?: string;
}

export interface CompiledVideoSceneBeat {
  id: string;
  purpose: string;
  title?: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  assets: ReadonlyArray<{
    kind: 'image' | 'audio' | 'compute';
    src: string;
  }>;
  props: Record<string, unknown>;
}

export interface CompiledVideoTimeline {
  title: string;
  fps: number;
  theme: CanonicalThemeId;
  totalFrames: number;
  scenes: ReadonlyArray<CompiledVideoSceneBeat>;
}

/**
 * Parses an array of scene inputs into a cumulative frame-accurate Remotion timeline.
 */
export function parseVideoSceneTimeline(
  scenes: ReadonlyArray<VideoScriptSceneInput>,
  fps = 30,
  file = '<video-script>',
): { totalFrames: number; scenes: ReadonlyArray<CompiledVideoSceneBeat> } {
  if (!Number.isFinite(fps) || fps <= 0) {
    throw new VideoCompilerError(`fps must be positive, received ${fps}`, {
      file,
      line: 1,
      column: 1,
      code: 'INVALID_FPS',
    });
  }

  let cursor = 0;
  const compiled: CompiledVideoSceneBeat[] = [];

  scenes.forEach((scene, index) => {
    if (!scene.id?.trim() || !scene.purpose?.trim()) {
      throw new VideoCompilerError(
        `Scene at index ${index} requires non-empty id and purpose`,
        {
          file,
          line: index + 1,
          column: 1,
          code: 'INVALID_SCENE',
        },
      );
    }
    const rawFrames =
      scene.durationFrames ?? Math.round((scene.durationSec ?? 4) * fps);
    if (!Number.isFinite(rawFrames) || rawFrames <= 0) {
      throw new VideoCompilerError(
        `Scene "${scene.id}" must have positive durationFrames`,
        {
          file,
          line: index + 1,
          column: 1,
          code: 'INVALID_SCENE',
        },
      );
    }

    const durationFrames = Math.round(rawFrames);
    const startFrame = cursor;
    const endFrame = startFrame + durationFrames;
    cursor = endFrame;

    compiled.push({
      id: scene.id,
      purpose: scene.purpose,
      title: scene.title,
      startFrame,
      endFrame,
      durationFrames,
      assets: scene.assets ?? [],
      props: scene.props ?? {},
    });
  });

  return { totalFrames: cursor, scenes: compiled };
}

/**
 * Compiles a VideoScriptDocument into a deterministic CompiledVideoTimeline.
 */
export function compileVideoScript(
  doc: VideoScriptDocument,
): CompiledVideoTimeline {
  const file = doc.file ?? '<video-script>';
  if (!doc.title || !doc.title.trim()) {
    throw new VideoCompilerError('VideoScriptDocument requires a non-empty title', {
      file,
      line: 1,
      column: 1,
      code: 'INVALID_DOCUMENT',
    });
  }
  if (!Array.isArray(doc.scenes) || doc.scenes.length === 0) {
    throw new VideoCompilerError('VideoScriptDocument requires at least one scene', {
      file,
      line: 1,
      column: 1,
      code: 'INVALID_DOCUMENT',
    });
  }

  const fps = doc.fps ?? 30;
  const theme: CanonicalThemeId = doc.theme ?? 'modern';
  const parsed = parseVideoSceneTimeline(doc.scenes, fps, file);

  return {
    title: doc.title.trim(),
    fps,
    theme,
    totalFrames: parsed.totalFrames,
    scenes: parsed.scenes,
  };
}
