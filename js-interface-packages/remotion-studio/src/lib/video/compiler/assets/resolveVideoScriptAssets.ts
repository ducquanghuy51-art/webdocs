import type { CompiledVideoTimeline } from '../parser/compileVideoScript';

export interface VideoScriptAssetRef {
  sceneId: string;
  kind: 'image' | 'audio' | 'compute';
  src: string;
  resolvedPath: string;
}

export interface ResolvedVideoAssetManifest {
  images: ReadonlyArray<VideoScriptAssetRef>;
  audio: ReadonlyArray<VideoScriptAssetRef>;
  computeRefs: ReadonlyArray<VideoScriptAssetRef>;
  missing: ReadonlyArray<VideoScriptAssetRef>;
}

function normalizeAssetPath(src: string, basePath: string): string {
  const trimmed = src.trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|data:|\/)/i.test(trimmed)) {
    return trimmed;
  }
  const cleanBase = basePath.replace(/\/+$/, '');
  return cleanBase ? `${cleanBase}/${trimmed}` : trimmed;
}

/**
 * Extracts and categorizes image, audio, and compute asset references from a compiled video timeline.
 */
export function resolveVideoScriptAssets(
  timeline: CompiledVideoTimeline,
  basePath = '/assets',
): ResolvedVideoAssetManifest {
  const images: VideoScriptAssetRef[] = [];
  const audio: VideoScriptAssetRef[] = [];
  const computeRefs: VideoScriptAssetRef[] = [];
  const missing: VideoScriptAssetRef[] = [];

  for (const scene of timeline.scenes) {
    for (const asset of scene.assets) {
      const resolvedPath = normalizeAssetPath(asset.src, basePath);
      const ref: VideoScriptAssetRef = {
        sceneId: scene.id,
        kind: asset.kind,
        src: asset.src,
        resolvedPath,
      };
      if (!resolvedPath) {
        missing.push(ref);
        continue;
      }
      if (asset.kind === 'image') {
        images.push(ref);
      } else if (asset.kind === 'audio') {
        audio.push(ref);
      } else {
        computeRefs.push(ref);
      }
    }
  }

  return { images, audio, computeRefs, missing };
}
