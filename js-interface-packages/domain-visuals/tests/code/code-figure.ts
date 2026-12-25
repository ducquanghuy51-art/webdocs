import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import { REVEAL_MILESTONES, validateDomainVisualProfile, type DomainVisualProfile } from '../../src/contracts/domain-visual.js';

export function markupOf(View: React.ComponentType<never>, props: object): string {
  return renderToStaticMarkup(React.createElement(View as React.ComponentType<object>, props));
}

const ENTITIES: Readonly<Record<string, string>> = { '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&amp;': '&' };

/** Chữ người đọc thấy (và chép được) trong mọi phần tử mang `attribute`. */
export function textsOf(markup: string, attribute: string): string[] {
  const found: string[] = [];
  const tags = /<(\/?)([a-z0-9]+)\b([^>]*?)(\/?)>|([^<]+)/g;
  let depth = 0;
  for (const [, close, , attributes = '', selfClosing, text] of markup.matchAll(tags)) {
    if (text !== undefined) {
      if (depth > 0) found[found.length - 1] += text.replace(/&(?:lt|gt|quot|amp|#x27);/g, (entity) => ENTITIES[entity]);
    } else if (close) {
      if (depth > 0) depth -= 1;
    } else if (depth > 0) {
      if (!selfClosing) depth += 1;
    } else if (new RegExp(`\\s${attribute}(=|\\s|$)`).test(attributes)) {
      found.push('');
      depth = 1;
    }
  }
  return found;
}

const partsIn = (markup: string) => new Set([...markup.matchAll(/data-part="([^"]+)"/g)].map(([, part]) => part));

/** Các điều hình HTML nào cũng phải đạt: hồ sơ hợp lệ, dữ liệu sai hiện thông báo, cỡ chữ, mô tả và các mốc tiến trình. */
export function assertCodeProfile<T extends object>(View: React.ComponentType<never>, profile: DomainVisualProfile<T>): void {
  assert.deepEqual(validateDomainVisualProfile(profile), []);

  const notice = markupOf(View, profile.samples.invalid.input as object);
  assert.match(notice, /role="alert"/);
  assert.doesNotMatch(notice, /data-domain-code/, 'Dữ liệu sai không được vẽ thành hình');
  for (const path of profile.samples.invalid.expectedPaths) assert.ok(notice.includes(path), `Thông báo thiếu "${path}"`);

  for (const name of ['typical', 'edge'] as const) {
    const data = profile.samples[name];
    for (const medium of ['video', 'slide', 'book'] as const) {
      for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
        const html = markupOf(View, { ...data, theme, medium, title: 'Tiêu đề' });
        assert.ok(html.includes('data-domain-code'), `${name}/${medium}/${theme}`);
        const sizes = [...html.matchAll(/font-size:([\d.]+)px/g)].map(([, size]) => Number(size));
        assert.ok(Math.min(...sizes) >= MEDIUM_TUNING_LIMITS[medium].minTextPx.figureLabel, `${name}/${medium}: chữ nhỏ nhất ${Math.min(...sizes)}px`);
        assert.doesNotMatch(html.replace(/>[^<]*</g, '><'), /NaN|Infinity|undefined/);
      }
    }
  }
  for (const milestone of REVEAL_MILESTONES) {
    const parts = partsIn(markupOf(View, { ...profile.samples.typical, progress: milestone / 100 }));
    assert.deepEqual(profile.reveal[milestone].filter((part) => !parts.has(part)), [], `Mốc ${milestone}% thiếu phần đã khai`);
  }
}
