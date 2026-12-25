import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeViSearch } from '../../../../src/app/components/SlideCatalog/catalogFilters';

test('normalizeViSearch folds Vietnamese diacritics and maps đ/Đ to d', () => {
  assert.equal(normalizeViSearch('Định lý & Chứng minh'), 'dinh ly & chung minh');
  assert.equal(normalizeViSearch('ĐỘNG LỰC HỌC'), 'dong luc hoc');
  assert.equal(normalizeViSearch('  Phản ứng Hóa học  '), 'phan ung hoa hoc');
});
