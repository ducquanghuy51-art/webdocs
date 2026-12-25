import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) {
      return { format: 'module', source: 'export default {};', shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const { SLIDE_INDEX, getSlideIndexItem } = await import('../../src/app/screens/templates/slide-index');
const { SLIDE_REGISTRY } = await import('../../src/lib/slide/templates/registry');

test('chỉ mục nhẹ của app khớp SLIDE_REGISTRY về thứ tự, tên và nhãn', () => {
  assert.deepEqual(
    SLIDE_INDEX,
    SLIDE_REGISTRY.map(({ id, purpose, purposeLabel, componentName }) => ({
      id,
      purpose,
      purposeLabel,
      componentName,
    })),
  );
});

test('id lạ quay về slide đầu tiên', () => {
  assert.equal(getSlideIndexItem('khong-co').id, SLIDE_REGISTRY[0].id);
});
