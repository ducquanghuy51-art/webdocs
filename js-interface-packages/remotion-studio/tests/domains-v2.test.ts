import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

function walkTsxFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'dist') continue;
      out.push(...walkTsxFiles(full));
    } else if (entry.name.endsWith('.tsx')) {
      out.push(full);
    }
  }
  return out;
}

describe('plan-050 domains v2 standards (182 files)', () => {
  const domainsDir = path.resolve(__dirname, '../src/lib/domains');
  const files = walkTsxFiles(domainsDir);

  it('covers all 182 domain TSX files without legacy staggerFrames=5..12', () => {
    expect(files.length).toBeGreaterThanOrEqual(182);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, file).not.toMatch(/staggerFrames\s*=\s*(5|6|7|8|9|10|12)\b/);
    }
  });

  it('enforces tabular-nums across all chart components rendering SVG/text', () => {
    const chartFiles = files.filter((f) =>
      f.replace(/\\/g, '/').includes('/domains/charts/'),
    );
    for (const file of chartFiles) {
      const content = fs.readFileSync(file, 'utf8');
      if (/<svg|<text/.test(content)) {
        expect(content, file).toMatch(/tabular-nums/);
      }
    }
  });

  it('eliminates sub-14px CSS fontSize and sub-14px SVG fontSize (except 18-col periodic table cells)', () => {
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, file).not.toMatch(/fontSize:\s*(8|9|10|11|12|13)\b/);
      if (!file.endsWith('GenChemPeriodicTable.tsx')) {
        expect(content, file).not.toMatch(
          /fontSize=\{?(8|9|10|11|12|13)\}?|fontSize="(8|9|10|11|12|13)"/,
        );
      }
    }
  });
});
