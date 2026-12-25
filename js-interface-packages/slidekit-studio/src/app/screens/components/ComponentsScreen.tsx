import { lazy } from 'react';
import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import { COMPUTE_VISUAL_CONTRACT } from '@webdocs/domain-visuals/schemas';
import {
  StudioCatalogFilter,
  StudioComponentWorkbench,
  type CanonicalShellThemeId,
} from '@webdocs/studio-shell';
import { PRIMITIVE_REGISTRY } from '../../../lib/primitives/shared/registry';
import type { DomainSubjectFilter } from '../../components/DomainCatalog/domainCatalogUtils';
import { LazyScreen } from '../../shell/LazyScreen';
import type { ComponentWorkbenchState } from './useComponentWorkbench';
import { primitiveGroup } from './workbench-items';

const DomainStage = lazy(() => import('./DomainStage').then((m) => ({ default: m.DomainStage })));
const PrimitiveStage = lazy(() =>
  import('./PrimitiveStage').then((m) => ({ default: m.PrimitiveStage })),
);
const LayoutStage = lazy(() => import('./LayoutStage').then((m) => ({ default: m.LayoutStage })));
const ComputeStage = lazy(() => import('./ComputeStage').then((m) => ({ default: m.ComputeStage })));

function countBy(ids: readonly string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const id of ids) counts[id] = (counts[id] ?? 0) + 1;
  return counts;
}
const DOMAIN_COUNTS = countBy(DOMAIN_CATALOG_METADATA.map((item) => item.domain));
const PRIMITIVE_COUNTS = countBy(PRIMITIVE_REGISTRY.map((entry) => primitiveGroup(entry.componentName)));

export interface ComponentsScreenProps {
  readonly workbench: ComponentWorkbenchState;
  readonly activeThemeId: CanonicalShellThemeId;
}

export function ComponentsScreen({
  workbench,
  activeThemeId,
}: ComponentsScreenProps) {
  const {
    componentSlot,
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
    setWbJsonOverride,
    wbCopied,
    setWbCopied,
    wbItems,
    activeWbItem,
    wbLiveDomainProps,
    activeWbCode,
  } = workbench;

  return (
    <StudioComponentWorkbench
      items={wbItems}
      activeItemId={activeWbItem?.id ?? ''}
      onSelectItem={(id) => {
        setWbSelectedId(id);
        setWbJsonOverride(null);
      }}
      viewMode={wbViewMode}
      onViewModeChange={setWbViewMode}
      filterBar={
        componentSlot === 'domains' ? (
          <StudioCatalogFilter
            catalog="domains"
            counts={DOMAIN_COUNTS}
            activeChipId={wbDomainFilter}
            onSelectChip={(id) => setWbDomainFilter(id as DomainSubjectFilter)}
            packageOptions={[
              { id: 'all', label: 'Mọi gói js-compute' },
              ...COMPUTE_VISUAL_CONTRACT.computePackages.map((pkg) => ({ id: pkg, label: pkg })),
            ]}
            activePackageId={wbComputeFilter}
            onSelectPackage={setWbComputeFilter}
            viewMode={wbViewMode}
            onViewModeChange={setWbViewMode}
            query={wbQuery}
            onQueryChange={setWbQuery}
            queryPlaceholder="Tìm hình"
          />
        ) : componentSlot === 'primitives' ? (
          <StudioCatalogFilter
            catalog="primitives"
            counts={PRIMITIVE_COUNTS}
            activeChipId={wbPrimitiveFilter}
            onSelectChip={setWbPrimitiveFilter}
            viewMode={wbViewMode}
            onViewModeChange={setWbViewMode}
            query={wbQuery}
            onQueryChange={setWbQuery}
            queryPlaceholder="Tìm khối"
          />
        ) : undefined
      }
      mediaControls={
        componentSlot === 'domains' ? (
          <div className="flex items-center gap-2 text-xs shrink-0 whitespace-nowrap">
            <label className="flex items-center gap-1 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={wbAnimateOnStep}
                onChange={(e) => setWbAnimateOnStep(e.target.checked)}
              />
              <span>Step</span>
            </label>
            {wbAnimateOnStep ? (
              <label className="flex items-center gap-1">
                <span>Step:</span>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={wbStep}
                  onChange={(e) => setWbStep(Math.max(1, Number(e.target.value) || 1))}
                  className="w-12 px-1.5 py-0.5 rounded border border-zinc-200"
                />
              </label>
            ) : null}
          </div>
        ) : undefined
      }
      onCopySnippet={() => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
          void navigator.clipboard.writeText(activeWbCode);
        }
        setWbCopied(true);
        setTimeout(() => setWbCopied(false), 1400);
      }}
      copied={wbCopied}
      renderStage={(wbItem) => {
        const stage = (() => {
          if (componentSlot === 'domains') {
            return (
              <DomainStage
                itemId={wbItem.id}
                activeThemeId={activeThemeId}
                data={wbLiveDomainProps}
                animateOnStep={wbAnimateOnStep}
                step={wbStep}
              />
            );
          }
          if (componentSlot === 'primitives') {
            return <PrimitiveStage itemId={wbItem.id} activeThemeId={activeThemeId} />;
          }
          if (componentSlot === 'layouts') {
            return <LayoutStage itemId={wbItem.id} activeThemeId={activeThemeId} />;
          }
          if (componentSlot === 'compute') {
            return <ComputeStage itemId={wbItem.id} activeThemeId={activeThemeId} />;
          }
          return null;
        })();
        if (stage) {
          return (
            <LazyScreen label="hình xem trước" resetKey={`${componentSlot}:${wbItem.id}`}>
              {stage}
            </LazyScreen>
          );
        }
        return (
          <div className="p-4 space-y-2">
            <div className="font-mono text-sm font-bold text-blue-600">{wbItem.name}</div>
            <p className="text-sm text-zinc-600">{wbItem.description}</p>
          </div>
        );
      }}
    />
  );
}
