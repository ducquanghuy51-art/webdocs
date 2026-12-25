import { useMemo, useState } from 'react';
import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import type {
  CanonicalShellThemeId,
  ComponentSlotId,
  StudioViewMode,
  StudioWorkbenchItem,
} from '@webdocs/studio-shell';
import { PRIMITIVE_REGISTRY } from '../../../lib/primitives/shared/registry';
import {
  buildDomainSlideSnippets,
  filterDomainCatalog,
  type DomainSubjectFilter,
} from '../../components/DomainCatalog/domainCatalogUtils';
import { buildWorkbenchItems } from './workbench-items';

/**
 * Trạng thái ngăn Components. Nằm ở khung app vì breadcrumb, tìm nhanh và Inspector cùng dùng,
 * và để giữ lựa chọn khi người dùng chuyển sang màn hình khác.
 */
export function useComponentWorkbench(activeThemeId: CanonicalShellThemeId) {
  const [componentSlot, setComponentSlot] = useState<ComponentSlotId>('domains');
  const [wbViewMode, setWbViewMode] = useState<StudioViewMode>('grid');
  const [wbDomainFilter, setWbDomainFilter] = useState<DomainSubjectFilter | 'diagrams'>('all');
  const [wbPrimitiveFilter, setWbPrimitiveFilter] = useState<string>('all');
  const [wbComputeFilter, setWbComputeFilter] = useState<string>('all');
  const [wbQuery, setWbQuery] = useState<string>('');
  const [wbSelectedId, setWbSelectedId] = useState<string>(DOMAIN_CATALOG_METADATA[0]?.id ?? 'VariationTableView');
  const [wbAnimateOnStep, setWbAnimateOnStep] = useState<boolean>(false);
  const [wbStep, setWbStep] = useState<number>(2);
  const [wbJsonOverride, setWbJsonOverride] = useState<string | null>(null);
  const [wbCopied, setWbCopied] = useState<boolean>(false);

  const wbDomainItems = useMemo(
    () =>
      wbDomainFilter === 'diagrams'
        ? []
        : filterDomainCatalog(DOMAIN_CATALOG_METADATA, {
            domain: wbDomainFilter,
            computePackage: wbComputeFilter,
            query: wbQuery,
          }),
    [wbDomainFilter, wbComputeFilter, wbQuery],
  );

  const wbItems: StudioWorkbenchItem[] = useMemo(
    () =>
      buildWorkbenchItems({
        componentSlot,
        domainItems: wbDomainItems,
        primitiveFilter: wbPrimitiveFilter,
        query: wbQuery,
      }),
    [componentSlot, wbDomainItems, wbPrimitiveFilter, wbQuery],
  );

  const activeWbItem = useMemo(
    () => wbItems.find((i) => i.id === wbSelectedId) ?? wbItems[0],
    [wbItems, wbSelectedId],
  );

  const activeDomainMeta = useMemo(
    () => DOMAIN_CATALOG_METADATA.find((d) => d.id === activeWbItem?.id),
    [activeWbItem],
  );

  const wbLiveDomainProps = useMemo(() => {
    if (!activeDomainMeta) return {};
    if (!wbJsonOverride) return activeDomainMeta.defaultProps;
    try {
      return JSON.parse(wbJsonOverride) as Record<string, unknown>;
    } catch {
      return activeDomainMeta.defaultProps;
    }
  }, [activeDomainMeta, wbJsonOverride]);

  const activeWbCode = useMemo(() => {
    if (activeDomainMeta) {
      return buildDomainSlideSnippets(activeDomainMeta, {
        theme: activeThemeId,
        animateOnStep: wbAnimateOnStep,
        step: wbStep,
      }).jsx;
    }
    if (componentSlot === 'primitives') {
      const prim = PRIMITIVE_REGISTRY.find((p) => p.id === activeWbItem?.id);
      if (prim) return prim.buildJsxSnippet(prim.defaultProps);
    }
    return `<${activeWbItem?.name ?? 'SlideComponent'} />`;
  }, [activeDomainMeta, activeThemeId, wbAnimateOnStep, wbStep, componentSlot, activeWbItem]);

  return {
    componentSlot,
    setComponentSlot,
    wbViewMode,
    setWbViewMode,
    wbDomainFilter,
    setWbDomainFilter,
    wbPrimitiveFilter,
    setWbPrimitiveFilter,
    wbComputeFilter,
    setWbComputeFilter,
    wbQuery,
    setWbQuery,
    setWbSelectedId,
    wbAnimateOnStep,
    setWbAnimateOnStep,
    wbStep,
    setWbStep,
    wbJsonOverride,
    setWbJsonOverride,
    wbCopied,
    setWbCopied,
    wbItems,
    activeWbItem,
    activeDomainMeta,
    wbLiveDomainProps,
    activeWbCode,
  };
}

export type ComponentWorkbenchState = ReturnType<typeof useComponentWorkbench>;
