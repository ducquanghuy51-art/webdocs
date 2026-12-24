import fs from 'node:fs';
import path from 'node:path';
import {describe, expect, it} from 'vitest';
import * as fastcalc from 'fastcalc';
import * as fastgeo from 'fastgeo';
import * as fastgraph from 'fastgraph';
import * as faststats from 'faststats';
import {LIBRARY_SUBGROUPS, SHOWCASE_ITEMS} from '../../../src/app/showcase/registry';

const PKG_EXPORTS: Record<string, Record<string, unknown>> = {
  fastcalc,
  fastgeo,
  fastgraph,
  faststats,
};

const FAST_COMPONENT_SUBGROUPS = new Set([
  'math-fastgeo',
  'math-fastcalc',
  'math-fastgraph',
  'math-faststats',
  'charts-faststats-descriptive',
  'charts-faststats-probability',
  'charts-faststats-inference',
  'charts-faststats-stochastic',
]);

describe('Showcase Classification & compatibleCommands Contract (plan-041)', () => {
  it('forbids the legacy phrase "Tương thích" in all subgroup labels', () => {
    for (const sg of LIBRARY_SUBGROUPS) {
      expect(sg.label.toLowerCase()).not.toContain('tương thích');
    }
  });

  it('requires every Fast* component to declare non-empty compatibleCommands', () => {
    const fastComponents = SHOWCASE_ITEMS.filter(
      (item) => item.libraryId !== 'examples' && FAST_COMPONENT_SUBGROUPS.has(item.subgroupId),
    );
    expect(fastComponents.length).toBeGreaterThan(0);

    for (const item of fastComponents) {
      expect(
        item.compatibleCommands.length,
        `Missing compatibleCommands for ${item.id}`,
      ).toBeGreaterThan(0);
    }
  });

  it('verifies every declared command exists as a real export in fastcalc/fastgeo/fastgraph/faststats', () => {
    for (const item of SHOWCASE_ITEMS) {
      if (item.compatibleCommands.length === 0) continue;

      const targetPkgs = item.compatiblePackages.filter((pkg) => pkg in PKG_EXPORTS);
      if (targetPkgs.length === 0) continue;

      for (const cmd of item.compatibleCommands) {
        const exists = targetPkgs.some(
          (pkg) => typeof PKG_EXPORTS[pkg]![cmd] === 'function',
        );
        expect(
          exists,
          `Command "${cmd}" declared on "${item.id}" was not found in [${targetPkgs.join(', ')}]`,
        ).toBe(true);
      }
    }
  });

  it('keeps UI Charts (12) cleanly separated from FastStats components', () => {
    const uiCharts = SHOWCASE_ITEMS.filter((item) =>
      item.subgroupId.startsWith('charts-ui-'),
    );
    expect(uiCharts.length).toBe(12);
    expect(uiCharts.every((item) => item.compatiblePackages.includes('standalone'))).toBe(
      true,
    );

    const boxPlot = SHOWCASE_ITEMS.find((i) => i.id === 'charts-box-plot');
    const videoBoxPlot = SHOWCASE_ITEMS.find((i) => i.id === 'charts-domain-boxplot');
    expect(boxPlot?.subgroupId).toBe('charts-faststats-descriptive');
    expect(videoBoxPlot).toBeUndefined();
  });

  it('verifies every ShowcaseItem filePath exists on disk and matches .ts/.tsx source glob', () => {
    const studioRoot = path.resolve(__dirname, '../../..');
    for (const item of SHOWCASE_ITEMS) {
      expect(
        /\.(ts|tsx)$/.test(item.filePath),
        `Invalid extension in filePath for ${item.id}: ${item.filePath}`,
      ).toBe(true);
      const absPath = path.join(studioRoot, item.filePath);
      expect(
        fs.existsSync(absPath),
        `Missing source file for ${item.id}: ${item.filePath}`,
      ).toBe(true);
    }
  });
});
