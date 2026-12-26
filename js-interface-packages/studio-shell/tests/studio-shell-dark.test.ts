import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useStudioShellDark } from '../src/index.js';

function open() {
  let result!: ReturnType<typeof useStudioShellDark>;
  renderToStaticMarkup(
    React.createElement(() => {
      result = useStudioShellDark();
      return null;
    }),
  );
  return result;
}

test('khung sáng hay tối còn nguyên khi mở lại; mặc định là sáng', () => {
  const store = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
  };
  Object.assign(globalThis, { window: { localStorage } });
  try {
    assert.equal(open()[0], false);
    open()[1]();
    assert.equal(open()[0], true);
    open()[1]();
    assert.equal(open()[0], false);
  } finally {
    delete (globalThis as { window?: unknown }).window;
  }
});
