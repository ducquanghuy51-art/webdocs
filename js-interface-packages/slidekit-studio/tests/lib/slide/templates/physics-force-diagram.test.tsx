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

const { SlidePhysicsForceDiagramTemplate } = await import(
  '../../../../src/lib/slide/templates/stem/physics-force-diagram/SlidePhysicsForceDiagramTemplate'
);
const { physicsForceDiagramProfile } = await import('../../../../src/lib/slide/templates/stem/physics-force-diagram/profile');
const { typical } = physicsForceDiagramProfile.samples;

const textOf = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');

test('K2-11: mẫu giữ ký hiệu, đơn vị, giá trị và góc nghiêng; không vẽ hợp lực đè gia tốc', () => {
  const html = renderToStaticMarkup(<SlidePhysicsForceDiagramTemplate {...typical} />);
  assert.doesNotMatch(html, /Dữ liệu (chưa|không) /);
  assert.doesNotMatch(html, /data-template-error/);
  assert.match(html, /data-part="incline"/);
  assert.match(html, /data-part="motion"/);
  assert.doesNotMatch(html, /data-part="resultant"/);
  const text = textOf(html);
  for (const value of ['42,4 N', '49,0 N', '8,5 N', '3,20 m/s']) assert.ok(text.includes(value), `thiếu "${value}"`);
});

test('K2-11: độ lớn của mẫu tỉ lệ với số ghi', () => {
  const forces = typical.forceDiagram.vectors!.filter(({ unit }) => unit === 'N');
  const [first] = forces;
  assert.equal(forces.length, 3);
  for (const force of forces) {
    const expected = (first.magnitude * Number(force.valueLabel!.replace(',', '.'))) / Number(first.valueLabel!.replace(',', '.'));
    assert.ok(Math.abs(force.magnitude - expected) < 0.01, `${force.symbolLatex}: ${force.magnitude}, đúng tỉ lệ là ${expected.toFixed(3)}`);
  }
});

test('đổi góc nghiêng thì phản lực và gia tốc tính lại, không còn số của 30°', () => {
  const html = renderToStaticMarkup(
    <SlidePhysicsForceDiagramTemplate title="Mặt nghiêng" forceDiagram={{ inclineAngleDeg: 45 }} />,
  );
  assert.match(html, /data-part="incline"/);
  const text = textOf(html);
  for (const value of ['α = 45°', 'Phản lực N = 34,6 N', 'Gia tốc a = 5,5 m/s²']) assert.ok(text.includes(value), `thiếu "${value}"`);
  assert.ok(!text.includes('42,4'));
});
