import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { VIDEO_TEMPLATE_REGISTRY } from '../src/lib/video';
import type { VideoSceneArchetype } from '../src/lib/video/templates/shared';

const EXPECTED_ARCHETYPES: VideoSceneArchetype[] = [
  'editorial-hero',
  'asymmetric-split',
  'full-bleed-visual',
  'bento-grid',
  'stage-caption-strip',
  'timeline-rail',
];

describe('plan-050 28 templates archetype diversity & temporal stagger', () => {
  it('registers all 28 templates with all 6 layout archetypes represented', () => {
    expect(VIDEO_TEMPLATE_REGISTRY).toHaveLength(28);
    const used = new Set(VIDEO_TEMPLATE_REGISTRY.map((entry) => entry.archetype));
    for (const archetype of EXPECTED_ARCHETYPES) {
      expect(used.has(archetype)).toBe(true);
    }
  });

  // Template làm theo hợp đồng nằm trong thư mục riêng và không còn khai báo `archetype`.
  it('declares archetype= and avoids legacy staggerFrames=5..8 in every template file not yet rebuilt', () => {
    const templatesDir = path.resolve(
      __dirname,
      '../src/lib/video/templates',
    );
    const files: string[] = [];
    const rebuilt: string[] = [];
    for (const group of ['opening', 'theory', 'analysis', 'practice', 'stem']) {
      const dir = path.join(templatesDir, group);
      for (const name of fs.readdirSync(dir)) {
        if (fs.statSync(path.join(dir, name)).isDirectory()) {
          rebuilt.push(name);
        } else if (name.startsWith('Video') && name.endsWith('Scene.tsx')) {
          files.push(path.join(dir, name));
        }
      }
    }
    expect(files.length + rebuilt.length).toBe(28);
    expect(rebuilt).toContain('concept-definition');
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).toMatch(/archetype="/);
      expect(content).not.toMatch(/staggerFrames\s*=\s*(5|6|7|8)\b/);
    }
  });
});
