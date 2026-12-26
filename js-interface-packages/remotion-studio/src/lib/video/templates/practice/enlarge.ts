import type {TemplateScene} from '../shared';

/**
 * Phóng cỡ chữ của cảnh ít nội dung để khung không trống và đọc được trên điện thoại.
 * Nội dung cao hơn khung thì `LayoutFit` thu lại.
 */
export function enlarge(scene: TemplateScene, factor: number): TemplateScene {
  const type = Object.fromEntries(
    Object.entries(scene.type).map(([name, size]) => [name, name === 'unit' ? size : Math.round(size * factor)]),
  ) as TemplateScene['type'];
  return {...scene, type};
}
