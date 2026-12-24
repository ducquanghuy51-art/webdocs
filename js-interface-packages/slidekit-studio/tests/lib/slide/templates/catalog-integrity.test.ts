import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonIntroMeta } from '../../../../src/lib/slide/templates/opening/lesson-intro/meta';
import { agendaRoadmapMeta } from '../../../../src/lib/slide/templates/opening/agenda-roadmap/meta';
import { sectionDividerMeta } from '../../../../src/lib/slide/templates/opening/section-divider/meta';
import { conceptDefinitionMeta } from '../../../../src/lib/slide/templates/theory/concept-definition/meta';
import { intuitionAnalogyMeta } from '../../../../src/lib/slide/templates/theory/intuition-analogy/meta';
import { keyTakeawayQuoteMeta } from '../../../../src/lib/slide/templates/theory/key-takeaway-quote/meta';
import { splitComparisonMeta } from '../../../../src/lib/slide/templates/analysis/split-comparison/meta';
import { pillarGridMeta } from '../../../../src/lib/slide/templates/analysis/pillar-grid/meta';
import { visualSpotlightMeta } from '../../../../src/lib/slide/templates/analysis/visual-spotlight/meta';
import { timelineEvolutionMeta } from '../../../../src/lib/slide/templates/analysis/timeline-evolution/meta';
import { stepDerivationMeta } from '../../../../src/lib/slide/templates/practice/step-derivation/meta';
import { codeWalkthroughMeta } from '../../../../src/lib/slide/templates/practice/code-walkthrough/meta';
import { workedExampleMeta } from '../../../../src/lib/slide/templates/practice/worked-example/meta';
import { summaryChecklistMeta } from '../../../../src/lib/slide/templates/practice/summary-checklist/meta';
import { narrativeHookMeta } from '../../../../src/lib/slide/templates/opening/narrative-hook/meta';
import { dataStoryChartMeta } from '../../../../src/lib/slide/templates/analysis/data-story-chart/meta';
import { processFrameworkMeta } from '../../../../src/lib/slide/templates/analysis/process-framework/meta';
import { closingQaMeta } from '../../../../src/lib/slide/templates/practice/closing-qa/meta';
import { theoremProofMeta } from '../../../../src/lib/slide/templates/theory/theorem-proof/meta';
import { theoremCorollaryMeta } from '../../../../src/lib/slide/templates/theory/theorem-corollary-edge/meta';
import { propertyAxiomsMeta } from '../../../../src/lib/slide/templates/theory/property-axioms/meta';
import { functionAnalysisMeta } from '../../../../src/lib/slide/templates/stem/function-analysis/meta';
import { physicsForceDiagramMeta } from '../../../../src/lib/slide/templates/stem/physics-force-diagram/meta';
import { physicsExperimentLabMeta } from '../../../../src/lib/slide/templates/stem/physics-experiment-lab/meta';
import { chemistryReactionMeta } from '../../../../src/lib/slide/templates/stem/chemistry-reaction/meta';
import { chemistryMolecularMeta } from '../../../../src/lib/slide/templates/stem/chemistry-molecular/meta';
import { algorithmTraceMeta } from '../../../../src/lib/slide/templates/stem/algorithm-trace/meta';
import { systemArchitectureMeta } from '../../../../src/lib/slide/templates/practice/system-architecture/meta';

const ALL_PURPOSES = [
  lessonIntroMeta,
  agendaRoadmapMeta,
  sectionDividerMeta,
  conceptDefinitionMeta,
  intuitionAnalogyMeta,
  keyTakeawayQuoteMeta,
  splitComparisonMeta,
  pillarGridMeta,
  visualSpotlightMeta,
  timelineEvolutionMeta,
  stepDerivationMeta,
  codeWalkthroughMeta,
  workedExampleMeta,
  summaryChecklistMeta,
  narrativeHookMeta,
  dataStoryChartMeta,
  processFrameworkMeta,
  closingQaMeta,
  theoremProofMeta,
  functionAnalysisMeta,
  physicsForceDiagramMeta,
  physicsExperimentLabMeta,
  chemistryReactionMeta,
  chemistryMolecularMeta,
  algorithmTraceMeta,
  systemArchitectureMeta,
  theoremCorollaryMeta,
  propertyAxiomsMeta,
];

const REQUIRED_STYLES = ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio'];
const VALID_SUBJECTS = new Set(['presentation', 'math', 'physics', 'chemistry', 'cs']);
const VALID_STAGES = new Set(['opening', 'theory', 'visual', 'practice', 'closing']);

test('Full library contains all 28 distinct purposes and 84 independent style variants', () => {
  assert.equal(ALL_PURPOSES.length, 28);

  const purposeIds = new Set(ALL_PURPOSES.map((p) => p.purpose));
  assert.equal(purposeIds.size, 28);

  const allStyles = ALL_PURPOSES.flatMap((p) => p.styles);
  assert.equal(allStyles.length, 84);

  const uniqueSlideIds = new Set(allStyles.map((s) => s.id));
  const uniqueComponentNames = new Set(allStyles.map((s) => s.componentName));
  assert.equal(uniqueSlideIds.size, 84);
  assert.equal(uniqueComponentNames.size, 84);
});

test('every purpose implements all 3 required visual styles with valid STEM & flow metadata', () => {
  for (const purposeMeta of ALL_PURPOSES) {
    assert.ok(purposeMeta.label.length > 0);
    assert.ok(purposeMeta.viLabel.length > 0);
    assert.ok(purposeMeta.description.length > 0);
    assert.ok(
      Array.isArray(purposeMeta.subjects) && purposeMeta.subjects.length > 0,
      `Missing subjects on ${purposeMeta.purpose}`,
    );
    for (const subj of purposeMeta.subjects!) {
      assert.ok(VALID_SUBJECTS.has(subj), `Invalid subject ${subj} on ${purposeMeta.purpose}`);
    }
    assert.ok(
      purposeMeta.flowStage && VALID_STAGES.has(purposeMeta.flowStage),
      `Invalid flowStage ${purposeMeta.flowStage} on ${purposeMeta.purpose}`,
    );

    const styleNames = purposeMeta.styles.map((s) => s.style);
    assert.deepEqual(styleNames, REQUIRED_STYLES);

    for (const styleSummary of purposeMeta.styles) {
      assert.equal(styleSummary.id, `${purposeMeta.purpose}/${styleSummary.style}`);
      assert.match(styleSummary.swatchHex, /^#[0-9A-Fa-f]{6}$/);
      assert.ok(styleSummary.tone === 'light' || styleSummary.tone === 'dark');
    }
  }
});

test('all 5 subject domains have dedicated coverage in the 26-purpose catalog', () => {
  for (const subject of VALID_SUBJECTS) {
    const count = ALL_PURPOSES.filter((p) => p.subjects?.includes(subject as never)).length;
    assert.ok(count >= 4, `Expected >= 4 purposes for subject ${subject}, got ${count}`);
  }
});

test('SLIDE_TEMPLATE_REGISTRY covers all 26 canonical Slide*Template components and 4 CanonicalThemeId', async () => {
  const { existsSync, readFileSync } = await import('node:fs');
  const { join } = await import('node:path');
  const { fileURLToPath } = await import('node:url');
  const { CANONICAL_THEME_IDS, SLIDE_CANONICAL_THEMES, resolveSlideTheme } = await import(
    '../../../../src/lib/slide/themes'
  );

  const templatesDir = fileURLToPath(new URL('../../../../src/lib/slide/templates', import.meta.url));
  const registrySource = readFileSync(join(templatesDir, 'registry.ts'), 'utf8');
  const slideTemplateMatches = registrySource.match(/Slide[A-Za-z]+Template/g) ?? [];
  const uniqueSlideTemplates = new Set(slideTemplateMatches);
  assert.ok(
    uniqueSlideTemplates.size >= 28,
    `Expected >= 28 Slide*Template symbols in registry.ts, got ${uniqueSlideTemplates.size}`
  );

  const TEMPLATE_GROUPS = ['opening', 'theory', 'analysis', 'practice', 'stem'] as const;
  for (const purposeMeta of ALL_PURPOSES) {
    const pascal = purposeMeta.purpose
      .split('-')
      .map((part: string) => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    const wrapperName = `Slide${pascal}Template`;
    const foundWrapper = TEMPLATE_GROUPS.some((group) =>
      existsSync(join(templatesDir, group, purposeMeta.purpose, `${wrapperName}.tsx`))
    );
    assert.ok(foundWrapper, `Missing wrapper file for ${wrapperName}`);
    assert.ok(registrySource.includes(wrapperName), `Missing ${wrapperName} in templates/registry.ts`);
  }

  assert.equal(CANONICAL_THEME_IDS.length, 4);
  for (const id of CANONICAL_THEME_IDS) {
    assert.ok(SLIDE_CANONICAL_THEMES[id], `Missing Slide canonical theme ${id}`);
    assert.equal(resolveSlideTheme(id).id, id);
  }

  const { readdirSync } = await import('node:fs');
  for (const group of TEMPLATE_GROUPS) {
    const groupDir = join(templatesDir, group);
    for (const entry of readdirSync(groupDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      for (const legacyStyle of ['academic-editorial', 'obsidian-kinetic', 'blueprint-studio']) {
        assert.equal(
          existsSync(join(groupDir, entry.name, legacyStyle)),
          false,
          `Legacy style dir ${group}/${entry.name}/${legacyStyle} must be removed`,
        );
      }
    }
  }
});
