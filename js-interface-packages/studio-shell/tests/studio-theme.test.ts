import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useStudioTheme } from '../src/index.js';

function open() {
  let result!: ReturnType<typeof useStudioTheme>;
  renderToStaticMarkup(
    React.createElement(() => {
      result = useStudioTheme();
      return null;
    }),
  );
  return result;
}

test('theme đã chọn còn nguyên khi mở lại; giá trị lạ về mặc định', () => {
  const store = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
  };
  Object.assign(globalThis, { window: { localStorage } });
  try {
    assert.equal(open()[0], 'editorial');
    open()[1]('modern');
    assert.equal(open()[0], 'modern');
    for (const key of store.keys()) store.set(key, 'khong-co');
    assert.equal(open()[0], 'editorial');
  } finally {
    delete (globalThis as { window?: unknown }).window;
  }
});
