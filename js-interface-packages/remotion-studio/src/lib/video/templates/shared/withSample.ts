import {createElement} from 'react';
import type React from 'react';
import type {TemplateId, TemplateProfile, TemplateProps} from '@webdocs/domain-visuals/contracts';
import type {VideoSceneTemplateBaseProps} from './video-template-helpers';

/** Cảnh xem thử: trường nào không truyền thì lấy từ mẫu điển hình của hồ sơ. */
export function withSample<Id extends TemplateId>(
  Component: React.FC<TemplateProps<'video', Id>>,
  profile: TemplateProfile<'video', Id>,
): React.FC<VideoSceneTemplateBaseProps> {
  const Sample: React.FC<VideoSceneTemplateBaseProps> = (props) =>
    createElement(Component, {...profile.samples.typical, ...props} as TemplateProps<'video', Id>);
  Sample.displayName = `Sample(${Component.displayName ?? profile.id})`;
  return Sample;
}
