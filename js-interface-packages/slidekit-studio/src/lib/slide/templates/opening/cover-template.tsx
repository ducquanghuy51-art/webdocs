'use client';

import type { ComponentType } from 'react';
import type { TemplateId, TemplateProfile, TemplateProps } from '@webdocs/domain-visuals/contracts';
import { defineSlideTemplate, slideTemplateIssues } from '../shared/define-slide-template';
import { SlideTemplateFrame } from '../shared/SlideTemplateFrame';

/**
 * Như `defineSlideTemplate`, nhưng `Body` tự dàn tiêu đề và phụ đề: slide mở đầu đặt tiêu đề
 * giữa khung với cỡ lớn, không đặt ở dòng đầu. Dữ liệu sai thì báo lỗi theo khung chung.
 */
export function defineCoverTemplate<Id extends TemplateId>(
  profile: TemplateProfile<'slide', Id>,
  Body: ComponentType<TemplateProps<'slide', Id>>,
) {
  const Rejected = defineSlideTemplate(profile, Body);
  return function SlideCoverTemplate(props: TemplateProps<'slide', Id>) {
    const all = props as Readonly<Record<string, any>>;
    if (slideTemplateIssues(profile, all).length > 0) return <Rejected {...props} />;
    return (
      <SlideTemplateFrame {...all} title={undefined} subtitle={undefined} purpose={profile.id} ariaLabel={all.title}>
        <Body {...props} />
      </SlideTemplateFrame>
    );
  };
}
