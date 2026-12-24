// Fixture âm: importer lạ, sổ cũ, thiếu owner và phát hành khi chưa xác nhận đều bị chặn.
import assert from 'node:assert/strict';
import test from 'node:test';
import { problems } from './downstream-register.mjs';

const data = { dependencies: [], importers: { 'a.ts': ['fastgeo'] }, breakingCalls: [] };
const register = (extra = {}) => ({ projects: { app: { owner: 'o', releaseAcknowledgement: 'pending', scan: data, ...extra } } });

test('sổ khớp thì đạt', () => assert.deepEqual(problems(register(), { app: data }), []));
test('importer chưa đăng ký bị chặn', () => assert.match(problems(register(), { app: data, other: data }).join(), /other: import gói/));
test('sổ cũ bị chặn', () => assert.match(problems(register(), { app: { ...data, importers: {} } }).join(), /sổ đã cũ/));
test('thiếu owner bị chặn', () => assert.match(problems(register({ owner: '' }), { app: data }).join(), /thiếu owner/));
test('phát hành khi chưa xác nhận bị chặn', () => assert.match(problems(register(), { app: data }, { release: true }).join(), /chưa xác nhận/));
test('migrated nhưng còn lời gọi lỗi bị chặn', () => {
  const broken = { ...data, breakingCalls: [{ file: 'a.ts', line: 1, call: 'renderSvg', key: 'theme' }] };
  const errors = problems(register({ releaseAcknowledgement: 'migrated', scan: broken }), { app: broken }, { release: true });
  assert.match(errors.join(), /sẽ lỗi/);
});
