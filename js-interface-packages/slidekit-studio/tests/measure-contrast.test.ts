import test from 'node:test';
import assert from 'node:assert/strict';
import { measureTextContrast } from './helpers/measure-contrast';

/** Nhãn KaTeX trong `foreignObject`, tâm hộp tại (50, 50). */
const label = (ink: string, x = 40) =>
  `<foreignObject x="${x}" y="40" width="20" height="20"><div style="color:${ink}">O</div></foreignObject>`;
const circle = (fill: string) => `<circle cx="50" cy="50" r="20" fill="${fill}"></circle>`;
const ratioOf = (body: string, background: string) =>
  measureTextContrast(`<svg>${body}</svg>`, background, '#000000')[0].ratio;

test('chữ trong foreignObject được so với hình vẽ trước, chứa tâm nhãn', () => {
  assert.ok(ratioOf(circle('#222222') + label('#ffffff'), '#ffffff') > 10);
});

test('chữ mờ trên hình vẫn bị báo, dù nổi trên nền trang', () => {
  assert.ok(ratioOf(circle('#eeeeee') + label('#ffffff'), '#000000') < 1.5);
});

test('hình vẽ sau nhãn hoặc không chứa nhãn thì không tính là nền', () => {
  assert.ok(ratioOf(label('#ffffff') + circle('#222222'), '#ffffff') < 1.1);
  assert.ok(ratioOf(circle('#222222') + label('#ffffff', 200), '#ffffff') < 1.1);
});
