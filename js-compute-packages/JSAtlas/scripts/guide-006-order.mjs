import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const atlasDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(atlasDir, '..', '..', '..');
const guidePath = path.join(repoRoot, 'docs', 'guide', 'guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md');

const guidePackageNames = {
  fastgeo: 'FastGeo',
  fastcalc: 'FastCalc',
  faststats: 'FastStats',
  fastgraph: 'FastGraph',
  fastmechanicdynamics: 'FastMechanicDynamics',
  fastthermodynamics: 'FastThermodynamics',
  fastelectromagnetics: 'FastElectromagnetics',
  fastnuclearquantum: 'FastNuclearQuantum',
  fastgeneralchemistry: 'FastGeneralChemistry',
  fastinorganicchemistry: 'FastInorganicChemistry',
  fastorganicchemistry: 'FastOrganicChemistry',
  fastappliedchemistry: 'FastAppliedChemistry',
};

export const GUIDE_006_PUBLIC_MAJOR_ORDER = ['compute', 'graphics', 'sdk'];
export const GUIDE_006_GRAPHICS_GROUP_ORDER = ['graphics-scenes', 'graphics-drivers', 'graphics-tables-io'];
export const GUIDE_006_SDK_GROUP_ORDER = ['sdk-config', 'sdk-themes', 'sdk-errors', 'sdk-types'];

function normalizeMarkdown(value) {
  return value.replace(/[`*_]/g, '').replace(/\s+/g, ' ').trim();
}

function parseGuideRows(section) {
  const groups = [];
  for (const line of section.split(/\r?\n/)) {
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
    if (cells.length !== 4 || !/^\d+$/.test(cells[0] ?? '')) continue;
    const name = normalizeMarkdown(cells[1]);
    const symbols = [...(cells[3] ?? '').matchAll(/`([A-Za-z_$][A-Za-z0-9_$]*)`/g)].map((match) => match[1]);
    if (!name || symbols.length === 0) continue;
    const declaredCount = Number.parseInt(cells[2] ?? '', 10);
    groups.push({ name, symbols, complete: declaredCount === symbols.length });
  }
  return groups;
}

export function parseGuide006Order(guideText, packageId) {
  const displayName = guidePackageNames[packageId];
  if (!displayName) throw new Error(`guide-006 has no package mapping for ${packageId}`);
  const headingLine = guideText.split(/\r?\n/).find((line) =>
    /^## \d+\./.test(line) && line.includes('Đặc tả Phân loại Chuẩn cho') && line.includes(displayName),
  );
  if (!headingLine) throw new Error(`guide-006 section not found for ${packageId}`);
  const headingIndex = guideText.indexOf(headingLine);
  const start = headingIndex + headingLine.length;
  const next = /^## \d+\./m.exec(guideText.slice(start));
  const section = guideText.slice(start, next ? start + next.index : undefined);
  const groups = parseGuideRows(section);
  if (groups.length === 0) throw new Error(`guide-006 contains no ordered group table for ${packageId}`);

  const byName = new Map();
  const symbolToRank = new Map();
  for (const [groupRank, group] of groups.entries()) {
    if (byName.has(group.name)) throw new Error(`guide-006 duplicates group "${group.name}" for ${packageId}`);
    const orderedGroup = { ...group, rank: groupRank, symbolRanks: new Map() };
    byName.set(group.name, orderedGroup);
    groups[groupRank] = orderedGroup;
    for (const [itemRank, symbol] of group.symbols.entries()) {
      if (symbolToRank.has(symbol)) throw new Error(`guide-006 lists ${symbol} in multiple groups for ${packageId}`);
      symbolToRank.set(symbol, { groupName: group.name, itemRank });
      byName.get(group.name).symbolRanks.set(symbol, itemRank);
    }
  }
  return { groups, byName, symbolToRank };
}

export function readGuide006Order(packageId) {
  return parseGuide006Order(readFileSync(guidePath, 'utf8'), packageId);
}

export function assertItemsMatchGuide(packageId, group, guideGroup) {
  const actual = group.items.map((item) => item.name);
  const expected = guideGroup.symbols;
  const actualSet = new Set(actual);
  const expectedSet = new Set(expected);
  const missing = expected.filter((name) => !actualSet.has(name));
  const undocumented = guideGroup.complete ? actual.filter((name) => !expectedSet.has(name)) : [];
  if (missing.length || undocumented.length || (guideGroup.complete && actual.length !== expected.length)) {
    throw new Error(
      `${packageId} group "${group.name}" differs from guide-006 (missing: ${missing.slice(0, 8).join(', ') || 'none'}; undocumented: ${undocumented.slice(0, 8).join(', ') || 'none'})`,
    );
  }
  if (guideGroup.complete) {
    const itemByName = new Map(group.items.map((item) => [item.name, item]));
    return guideGroup.symbols.map((name) => itemByName.get(name));
  }
  return [...group.items];
}

export function orderComputeGroups(packageId, groups, guideOrder) {
  const itemOwners = new Map();
  for (const group of groups) {
    for (const item of group.items) {
      if (itemOwners.has(item.name)) throw new Error(`${packageId}: duplicate compute item ${item.name} before guide ordering`);
      itemOwners.set(item.name, group);
    }
  }

  const expectedNames = new Set(guideOrder.groups.filter((group) => group.complete).flatMap((group) => group.symbols));
  const missing = [...expectedNames].filter((name) => !itemOwners.has(name));
  const completeGroupNames = new Set(guideOrder.groups.filter((group) => group.complete).map((group) => group.name));
  const undocumented = [...itemOwners.entries()]
    .filter(([name, owner]) => !guideOrder.symbolToRank.has(name) && completeGroupNames.has(owner.name))
    .map(([name]) => name);
  if (missing.length || undocumented.length) {
    throw new Error(
      `${packageId} public compute inventory differs from guide-006 (missing: ${missing.slice(0, 8).join(', ') || 'none'}; undocumented: ${undocumented.slice(0, 8).join(', ') || 'none'})`,
    );
  }

  return guideOrder.groups.map((expected) => {
    let template = groups.find((group) => group.name === expected.name);
    if (!template) {
      const anchorCounts = new Map();
      for (const name of expected.symbols) {
        const owner = itemOwners.get(name);
        if (owner) anchorCounts.set(owner.id, { group: owner, count: (anchorCounts.get(owner.id)?.count ?? 0) + 1 });
      }
      template = [...anchorCounts.values()].sort((a, b) => b.count - a.count)[0]?.group;
    }
    if (!template) throw new Error(`${packageId}: cannot map guide-006 group "${expected.name}" to package exports`);
    const items = expected.complete
      ? expected.symbols.map((name) => itemOwners.get(name).items.find((item) => item.name === name))
      : template.items;
    const ownerCounts = new Map();
    if (expected.complete) {
      for (const name of expected.symbols) {
        const owner = itemOwners.get(name);
        ownerCounts.set(owner.id, { group: owner, count: (ownerCounts.get(owner.id)?.count ?? 0) + 1 });
      }
    }
    const groupTemplate = [...ownerCounts.values()].sort((a, b) => b.count - a.count)[0]?.group ?? template;
    return {
      ...groupTemplate,
      id: groupTemplate.id,
      name: expected.name,
      items: assertItemsMatchGuide(packageId, { ...template, name: expected.name, items }, expected),
    };
  });
}

export function runGuide006NegativeFixtures() {
  const guideGroup = { name: 'fixture', complete: true, symbols: ['zeta', 'alpha'], symbolRanks: new Map([['zeta', 0], ['alpha', 1]]) };
  const makeGroup = (names) => ({ name: 'fixture', items: names.map((name) => ({ name })) });
  const ordered = assertItemsMatchGuide('fixture', makeGroup(['alpha', 'zeta']), guideGroup).map((item) => item.name);
  if (ordered.join(',') !== 'zeta,alpha') throw new Error('guide-006 fixture did not restore declared item order');
  for (const invalid of [['alpha'], ['zeta', 'alpha', 'extra']]) {
    let rejected = false;
    try { assertItemsMatchGuide('fixture', makeGroup(invalid), guideGroup); } catch { rejected = true; }
    if (!rejected) throw new Error(`guide-006 negative fixture was accepted: ${invalid.join(',')}`);
  }
}

runGuide006NegativeFixtures();
