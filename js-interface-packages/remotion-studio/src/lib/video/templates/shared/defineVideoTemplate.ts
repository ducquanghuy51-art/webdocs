import {createElement, useMemo} from 'react';
import type React from 'react';
import {
  checkTemplateProps,
  templateComponentName,
  type TemplateId,
  type TemplateProfile,
  type TemplateProps,
  type VideoTemplateBaseProps,
} from '@webdocs/domain-visuals/contracts';
import {useVideoTheme} from '@lib/core';
import {useStageContext, VideoStageLayout} from '../../stage/shell/VideoStageLayout';
import {checkLatexSyntax} from './checkLatex';
import {TemplateErrorPanel} from './TemplateErrorPanel';
import {TemplateFrame} from './TemplateFrame';
import type {TemplateScene} from './templateScene';

export interface TemplateBodyProps<Id extends TemplateId> {
  /** Dữ liệu đã qua phép kiểm của hợp đồng. */
  data: TemplateProps<'video', Id>;
  scene: TemplateScene;
  /** Số khung hình lệch nhau giữa hai mục kế tiếp. */
  stagger: number;
}

export interface VideoTemplateDefinition<Id extends TemplateId> {
  profile: TemplateProfile<'video', Id>;
  /** Phần thân: chỉ vẽ dữ liệu riêng của mục đích này. */
  Body: React.FC<TemplateBodyProps<Id>>;
  /** Độ lệch mặc định giữa hai mục. */
  stagger?: number;
  /** Số khung hình dựng xong cảnh với dữ liệu đã cho. Mặc định theo hồ sơ. */
  enterFrames?: (data: TemplateProps<'video', Id>, stagger: number) => number;
}

/**
 * Tạo component của một template từ hồ sơ và phần thân. Kiểu gốc lo kiểm dữ liệu, vùng an toàn,
 * phần đầu, phần chân, nhịp dựng cảnh, giữ hình cuối và tự vừa khung.
 */
export function defineVideoTemplate<Id extends TemplateId>({
  profile,
  Body,
  stagger: defaultStagger = 12,
  enterFrames = () => profile.rules.enterFrames,
}: VideoTemplateDefinition<Id>): React.FC<TemplateProps<'video', Id>> {
  const component = templateComponentName('video', profile.id);

  const Template: React.FC<TemplateProps<'video', Id>> = (props) => {
    const theme = useVideoTheme();
    const outer = useStageContext();
    const base = props as unknown as VideoTemplateBaseProps;
    const issues = useMemo(() => {
      const values = props as unknown as Readonly<Record<string, unknown>>;
      const limits = profile.overflow.strategy === 'error' ? profile.capacity : {};
      const found = checkTemplateProps('video', profile.id, values, limits);
      return found.length > 0 ? found : checkLatexSyntax(values);
    }, [props]);
    const stagger = base.staggerFrames ?? defaultStagger;
    const isTallPhone = outer.height / outer.width > 1.5;
    const content =
      issues.length > 0
        ? createElement(TemplateErrorPanel, {component, issues})
        : createElement(TemplateFrame, {
            id: profile.id,
            data: base,
            enterFrames: enterFrames(props, stagger),
            holdFrames: base.holdFrames ?? profile.rules.holdFrames,
            render: (scene) => createElement(Body, {data: props, scene, stagger}),
          });
    return createElement(VideoStageLayout, {
      align: 'start',
      safeArea:
        outer.safeArea !== 'none'
          ? outer.safeArea
          : isTallPhone
            ? 'social-vertical'
            : 'broadcast-action',
      style: {boxSizing: 'border-box', background: theme.colors.background, ...base.style},
      children: content,
    });
  };
  Template.displayName = component;
  return Template;
}
