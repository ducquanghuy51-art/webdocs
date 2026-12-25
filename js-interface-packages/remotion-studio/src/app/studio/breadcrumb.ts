import type {ComponentSlotId} from '@webdocs/studio-shell';
import type {LabId, StudioApp} from './useStudioApp';

const SLOT_LABELS: Record<ComponentSlotId, string> = {
  domains: 'Domains',
  primitives: 'Primitives',
  layouts: 'Layouts',
  compute: 'Compute',
  core: 'Core',
};

const LAB_LABELS: Record<LabId, string> = {
  transitions: 'Video Transitions Lab',
  animations: 'Video Motion Lab',
  'player-timeline': 'Remotion Compiler',
};

export function buildBreadcrumb({
  pillar,
  screen,
  activeItem,
  componentSlot,
  labId,
}: Pick<StudioApp, 'pillar' | 'screen' | 'activeItem' | 'componentSlot' | 'labId'>): string[] {
  const base = ['Remotion Studio'];
  if (pillar === 'overview') return [...base, 'Tổng quan Studio'];
  if (pillar === 'templates' && screen === 'detail') {
    const humanLabel = activeItem.name
      .replace(/^Video/, '')
      .replace(/Scene$/, '')
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .trim();
    return [...base, 'Templates', humanLabel || activeItem.name];
  }
  if (screen === 'detail') {
    if (pillar === 'components') {
      return [...base, 'Components', SLOT_LABELS[componentSlot] ?? componentSlot, activeItem.name];
    }
    return [...base, 'Examples', activeItem.name];
  }
  if (pillar === 'examples') return [...base, 'Examples'];
  if (pillar === 'templates') return [...base, 'Templates'];
  if (pillar === 'components') {
    return [...base, 'Components', SLOT_LABELS[componentSlot] ?? componentSlot];
  }
  return [...base, 'Studio Lab', LAB_LABELS[labId]];
}
