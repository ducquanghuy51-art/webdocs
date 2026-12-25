import type {StudioApp} from './useStudioApp';
import {coreSpec} from './slots';

/**
 * Mục đang mở, để khung dựng đường dẫn và đánh dấu thanh bên.
 * Đang xem danh sách thì không có mục nào, kể cả khi trước đó đã mở một mục.
 */
export function describeLocation({
  pillar,
  screen,
  wbViewMode,
  componentSlot,
  showNativeDomains,
  canonicalTheme,
  activeItem,
  activeDomain,
}: Pick<
  StudioApp,
  'pillar' | 'screen' | 'wbViewMode' | 'componentSlot' | 'showNativeDomains' | 'canonicalTheme' | 'activeItem' | 'activeDomain'
>): {activeTemplateId: string | undefined; itemTitle: string | undefined} {
  const none = {activeTemplateId: undefined, itemTitle: undefined};
  if (pillar === 'components') {
    if (screen !== 'detail' && wbViewMode !== 'stage') return none;
    const title =
      componentSlot === 'domains' && !showNativeDomains
        ? activeDomain.titleVi
        : (coreSpec(activeItem.name)?.labelVi ?? activeItem.name);
    return {...none, itemTitle: title};
  }
  if (screen !== 'detail') return none;
  if (pillar === 'templates') return {...none, activeTemplateId: `${activeItem.templatePurpose}::${canonicalTheme}`};
  if (pillar === 'examples') return {...none, itemTitle: activeItem.name};
  return none;
}
