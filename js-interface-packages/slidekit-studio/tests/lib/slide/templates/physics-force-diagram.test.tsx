import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

const { SlidePhysicsForceDiagramTemplate, slidePhysicsForceDiagramSampleProps } = await import(
  '../../../../src/lib/slide/templates/stem/physics-force-diagram/SlidePhysicsForceDiagramTemplate'
);

test('K2-11: useDomainVisual giữ ký hiệu, đơn vị, giá trị và góc nghiêng; không vẽ hợp lực đè gia tốc', () => {
  const html = renderToStaticMarkup(<SlidePhysicsForceDiagramTemplate useDomainVisual />);
  assert.doesNotMatch(html, /Dữ liệu (chưa|không) /);
  assert.match(html, /data-part="incline"/);
  assert.match(html, /data-part="motion"/);
  assert.doesNotMatch(html, /data-part="resultant"/);
  const text = html.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');
  for (const value of ['42,4 N', '49,0 N', '8,5 N', '3,20 m/s']) assert.ok(text.includes(value), `thiếu "${value}"`);
});

test('K2-11: độ lớn của mẫu tỉ lệ với số ghi', () => {
  const forces = slidePhysicsForceDiagramSampleProps.vectors.filter(({ unit }) => unit === 'N');
  const [first] = forces;
  for (const force of forces) {
    const expected = (first.magnitude * Number(force.valueLabel)) / Number(first.valueLabel);
    assert.ok(Math.abs(force.magnitude - expected) < 0.01, `${force.symbol}: ${force.magnitude}, đúng tỉ lệ là ${expected.toFixed(3)}`);
  }
});
