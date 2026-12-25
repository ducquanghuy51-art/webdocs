import {describe, expect, it} from 'vitest';
import {LIBRARY_GROUPS, LIBRARY_SUBGROUPS, SHOWCASE_ITEMS} from '../../../src/app/showcase/registry';

describe('Showcase Sidebar Functional Subgroups Contract', () => {
  it('assigns every Showcase item to a valid subgroup matching its libraryId', () => {
    const subgroupById = new Map(LIBRARY_SUBGROUPS.map((sg) => [sg.id, sg]));
    expect(SHOWCASE_ITEMS.length).toBe(358);

    for (const item of SHOWCASE_ITEMS) {
      const subgroup = subgroupById.get(item.subgroupId);
      expect(subgroup, `Missing subgroup for ${item.id}`).toBeDefined();
      expect(subgroup?.libraryId).toBe(item.libraryId);
      expect(item.subgroupLabel).toBe(subgroup?.label);
    }
  });

  it('ensures every library group has functional subgroups and no subgroup is empty', () => {
    for (const group of LIBRARY_GROUPS) {
      const groupSubgroups = LIBRARY_SUBGROUPS.filter((sg) => sg.libraryId === group.id);
      expect(groupSubgroups.length).toBeGreaterThan(0);

      for (const subgroup of groupSubgroups) {
        const count = SHOWCASE_ITEMS.filter((item) => item.subgroupId === subgroup.id).length;
        expect(count, `Subgroup ${subgroup.id} is empty`).toBeGreaterThan(0);
      }
    }

    const mathSubgroups = LIBRARY_SUBGROUPS.filter((sg) => sg.libraryId === 'math').map((sg) => sg.id);
    expect(mathSubgroups).toEqual([
      'math-fastgeo',
      'math-fastcalc',
      'math-fastgraph',
      'math-faststats',
      'math-space3d',
      'math-algebra-proof',
    ]);
    expect(LIBRARY_SUBGROUPS.some((sg) => sg.id.includes('unclassified'))).toBe(false);
    expect(LIBRARY_SUBGROUPS.some((sg) => sg.label.toLowerCase().includes('tương thích'))).toBe(false);
    expect(LIBRARY_SUBGROUPS.some((sg) => sg.label.includes('(26)'))).toBe(false);

    const boxPlot = SHOWCASE_ITEMS.find((i) => i.id === 'charts-box-plot');
    const videoBoxPlot = SHOWCASE_ITEMS.find((i) => i.id === 'charts-domain-boxplot');
    expect(boxPlot?.subgroupId).toBe('charts-faststats-descriptive');
    expect(videoBoxPlot).toBeUndefined();
  });
});

