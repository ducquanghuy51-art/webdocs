import test from 'node:test';
import assert from 'node:assert/strict';
import type { SlidePurposeMeta } from '../../../../src/lib/core/types';
import {
  countPurposesBySubject,
  filterSlidePurposes,
  normalizeViSearch,
} from '../../../../src/app/components/SlideCatalog/catalogFilters';

const MOCK_PURPOSES: SlidePurposeMeta[] = [
  {
    purpose: 'theorem-proof',
    label: 'Theorem & Proof',
    viLabel: 'Định lý & Chứng minh',
    description: 'Khung phát biểu định lý Toán học và chứng minh từng bước.',
    subjects: ['math'],
    flowStage: 'theory',
    styles: [
      {
        id: 'theorem-proof/academic-editorial',
        style: 'academic-editorial',
        styleLabel: 'Academic Editorial',
        componentName: 'TheoremProofEditorial',
        tone: 'light',
        swatchHex: '#FAF8F5',
      },
    ],
  },
  {
    purpose: 'physics-force-diagram',
    label: 'Physics Force Diagram',
    viLabel: 'Phân tích Lực & Vật lý',
    description: 'Sơ đồ Free-Body Diagram và phương trình Định luật II Newton.',
    subjects: ['physics'],
    flowStage: 'visual',
    styles: [
      {
        id: 'physics-force-diagram/blueprint-studio',
        style: 'blueprint-studio',
        styleLabel: 'Blueprint Studio',
        componentName: 'PhysicsForceDiagramBlueprint',
        tone: 'light',
        swatchHex: '#F4F6F9',
      },
    ],
  },
  {
    purpose: 'chemistry-reaction',
    label: 'Chemistry Reaction',
    viLabel: 'Phản ứng & Năng lượng Hóa học',
    description: 'Cân bằng phương trình phản ứng và giản đồ năng lượng hoạt hóa.',
    subjects: ['chemistry'],
    flowStage: 'visual',
    styles: [
      {
        id: 'chemistry-reaction/academic-editorial',
        style: 'academic-editorial',
        styleLabel: 'Academic Editorial',
        componentName: 'ChemistryReactionEditorial',
        tone: 'light',
        swatchHex: '#FAF8F5',
      },
    ],
  },
  {
    purpose: 'algorithm-trace',
    label: 'Algorithm Trace',
    viLabel: 'Truy vết Giải thuật',
    description: 'Theo dõi biến số và con trỏ mảng theo từng bước chạy thuật toán.',
    subjects: ['cs'],
    flowStage: 'practice',
    styles: [
      {
        id: 'algorithm-trace/obsidian-kinetic',
        style: 'obsidian-kinetic',
        styleLabel: 'Obsidian Kinetic',
        componentName: 'AlgorithmTraceKinetic',
        tone: 'dark',
        swatchHex: '#0A0D12',
      },
    ],
  },
  {
    purpose: 'narrative-hook',
    label: 'Narrative Hook',
    viLabel: 'Mở bài & Nghịch lý',
    description: 'Slide mở đầu thuyết trình nêu nghịch lý và câu hỏi trung tâm.',
    subjects: ['presentation', 'math'],
    flowStage: 'opening',
    styles: [
      {
        id: 'narrative-hook/obsidian-kinetic',
        style: 'obsidian-kinetic',
        styleLabel: 'Obsidian Kinetic',
        componentName: 'NarrativeHookKinetic',
        tone: 'dark',
        swatchHex: '#0A0D12',
      },
    ],
  },
];

test('normalizeViSearch folds Vietnamese diacritics and maps đ/Đ to d', () => {
  assert.equal(normalizeViSearch('Định lý & Chứng minh'), 'dinh ly & chung minh');
  assert.equal(normalizeViSearch('ĐỘNG LỰC HỌC'), 'dong luc hoc');
  assert.equal(normalizeViSearch('  Phản ứng Hóa học  '), 'phan ung hoa hoc');
});

test('filterSlidePurposes filters accurately by subject, flowStage, and Vietnamese query', () => {
  assert.equal(filterSlidePurposes(MOCK_PURPOSES, { subject: 'math' }).length, 2);
  assert.equal(filterSlidePurposes(MOCK_PURPOSES, { subject: 'physics' }).length, 1);
  assert.equal(filterSlidePurposes(MOCK_PURPOSES, { flowStage: 'visual' }).length, 2);

  // Diacritic-insensitive Vietnamese search including đ -> d
  const dinhLyMatches = filterSlidePurposes(MOCK_PURPOSES, { query: 'dinh ly' });
  assert.equal(dinhLyMatches.length, 1);
  assert.equal(dinhLyMatches[0].purpose, 'theorem-proof');

  // Combined subject + query
  const chemMatches = filterSlidePurposes(MOCK_PURPOSES, {
    subject: 'chemistry',
    query: 'nang luong',
  });
  assert.equal(chemMatches.length, 1);
  assert.equal(chemMatches[0].purpose, 'chemistry-reaction');
});

test('countPurposesBySubject totals each domain cleanly', () => {
  const counts = countPurposesBySubject(MOCK_PURPOSES);
  assert.equal(counts.all, 5);
  assert.equal(counts.math, 2);
  assert.equal(counts.physics, 1);
  assert.equal(counts.chemistry, 1);
  assert.equal(counts.cs, 1);
  assert.equal(counts.presentation, 1);
});
