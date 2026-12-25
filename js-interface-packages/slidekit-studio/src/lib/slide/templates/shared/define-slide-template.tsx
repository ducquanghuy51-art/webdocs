'use client';

import type { ComponentType } from 'react';
import {
  checkTemplateProps,
  type ContractIssue,
  type FieldCapacity,
  type TemplateId,
  type TemplateProfile,
  type TemplateProps,
} from '@webdocs/domain-visuals/contracts';
import { SlideCallout } from '../../../primitives/overlays/SlideCallout';
import { renderKatexToHtml } from '../../../primitives/shared/utils';
import { SlideTemplateFrame } from './SlideTemplateFrame';

/**
 * Lúc chạy chỉ chặn phần vượt sức chứa; ít hơn mức tối thiểu vẫn vẽ được.
 */
function upperLimits(capacity: Readonly<Record<string, FieldCapacity | undefined>>) {
  const open = (range: FieldCapacity['items']) => (range ? { ...range, min: 0 } : undefined);
  return Object.fromEntries(
    Object.entries(capacity).map(([name, limit]) => [
      name,
      { items: open(limit?.items), characters: open(limit?.characters), lines: open(limit?.lines) },
    ]),
  );
}

/** Công thức hỏng (trường đuôi `Latex`, `latex`) ở mọi độ sâu. */
function latexIssues(value: unknown, path: string): ContractIssue[] {
  if (typeof value === 'string') {
    if (!/latex$/i.test(path) || !renderKatexToHtml(value, false).hasError) return [];
    return [{ path, message: 'Công thức LaTeX không dựng được.' }];
  }
  if (Array.isArray(value)) return value.flatMap((item, index) => latexIssues(item, `${path}[${index}]`));
  if (typeof value !== 'object' || value === null || '$$typeof' in value) return [];
  return Object.entries(value).flatMap(([key, item]) => latexIssues(item, path ? `${path}.${key}` : key));
}

export function slideTemplateIssues<Id extends TemplateId>(
  profile: TemplateProfile<'slide', Id>,
  props: Readonly<Record<string, unknown>>,
): readonly ContractIssue[] {
  const issues = checkTemplateProps('slide', profile.id, props, upperLimits(profile.capacity));
  return issues.length > 0 ? issues : latexIssues(props, '');
}

/**
 * Dựng component công khai của một template: kiểm props theo hợp đồng, báo lỗi rõ khi sai,
 * rồi đặt phần nội dung `Body` vào khung chung. Mỗi template chỉ cần hồ sơ, `Body` và dữ liệu mẫu.
 */
export function defineSlideTemplate<Id extends TemplateId>(
  profile: TemplateProfile<'slide', Id>,
  Body: ComponentType<TemplateProps<'slide', Id>>,
) {
  return function SlideTemplate(props: TemplateProps<'slide', Id>) {
    const all = props as Readonly<Record<string, any>>;
    const issues = slideTemplateIssues(profile, all);

    if (issues.length > 0) {
      return (
        <SlideTemplateFrame purpose={profile.id} theme={all.theme} ariaLabel="Slide thiếu hoặc sai dữ liệu">
          <div data-template-error="">
            <SlideCallout tone="danger" title={`Không vẽ được template "${profile.id}"`}>
              <ul style={{ margin: 0, paddingLeft: '1.2em', listStyle: 'disc' }}>
                {issues.slice(0, 6).map((issue) => (
                  <li key={`${issue.path}-${issue.message}`}>
                    <code>{issue.path}</code>: {issue.message}
                  </li>
                ))}
              </ul>
            </SlideCallout>
          </div>
        </SlideTemplateFrame>
      );
    }

    return (
      <SlideTemplateFrame {...all} purpose={profile.id} ariaLabel={all.title ?? profile.purposeVi}>
        <Body {...props} />
      </SlideTemplateFrame>
    );
  };
}
