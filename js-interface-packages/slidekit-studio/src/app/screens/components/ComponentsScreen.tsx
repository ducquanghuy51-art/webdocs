import { lazy } from 'react';
import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import { COMPUTE_VISUAL_CONTRACT } from '@webdocs/domain-visuals/schemas';
import {
  StudioComponentWorkbench,
  StudioFilterRibbon,
  type CanonicalShellThemeId,
} from '@webdocs/studio-shell';
import { PRIMITIVE_REGISTRY } from '../../../lib/primitives/shared/registry';
import type { DomainSubjectFilter } from '../../components/DomainCatalog/domainCatalogUtils';
import { LazyScreen } from '../../shell/LazyScreen';
import type { ComponentWorkbenchState } from './useComponentWorkbench';

const DomainStage = lazy(() => import('./DomainStage').then((m) => ({ default: m.DomainStage })));
const PrimitiveStage = lazy(() =>
  import('./PrimitiveStage').then((m) => ({ default: m.PrimitiveStage })),
);
const LayoutStage = lazy(() => import('./LayoutStage').then((m) => ({ default: m.LayoutStage })));
const ComputeStage = lazy(() => import('./ComputeStage').then((m) => ({ default: m.ComputeStage })));

export interface ComponentsScreenProps {
  readonly workbench: ComponentWorkbenchState;
  readonly activeThemeId: CanonicalShellThemeId;
  readonly inspectorOpen: boolean;
  readonly onToggleInspector: () => void;
}

export function ComponentsScreen({
  workbench,
  activeThemeId,
  inspectorOpen,
  onToggleInspector,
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
          <StudioFilterRibbon
            chips={[
              { id: 'all', label: 'Tất cả', count: DOMAIN_CATALOG_METADATA.length },
              { id: 'math', label: 'Toán', count: 12 },
              { id: 'charts', label: 'Thống kê', count: 13 },
              { id: 'physics', label: 'Vật lý', count: 10 },
              { id: 'chemistry', label: 'Hóa học', count: 10 },
              { id: 'code', label: 'Mã nguồn', count: 3 },
            ]}
            activeChipId={wbDomainFilter}
            onSelectChip={(id) => setWbDomainFilter(id as DomainSubjectFilter | 'diagrams')}
            packageOptions={[
              { id: 'all', label: 'Mọi gói js-compute' },
              ...COMPUTE_VISUAL_CONTRACT.computePackages.map((pkg) => ({ id: pkg, label: pkg })),
            ]}
            activePackageId={wbComputeFilter}
            onSelectPackage={(pkg) => setWbComputeFilter(pkg)}
            viewMode={wbViewMode}
            onViewModeChange={setWbViewMode}
            rightExtra={
              <input
                type="search"
                value={wbQuery}
                onChange={(e) => setWbQuery(e.target.value)}
                placeholder="Tìm tên Slide*..."
                className="px-2.5 py-1 rounded border border-zinc-200 text-xs bg-white"
              />
            }
          />
        ) : componentSlot === 'primitives' ? (
          (() => {
            const counts = new Map<string, number>();
            for (const p of PRIMITIVE_REGISTRY) {
              counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
            }
            const chips = [
              { id: 'all', label: 'Tất cả', count: PRIMITIVE_REGISTRY.length },
              ...Array.from(counts.entries()).map(([cat, count]) => ({
                id: cat,
                label: cat.charAt(0).toUpperCase() + cat.slice(1),
                count,
              })),
            ];
            return (
              <StudioFilterRibbon
                chips={chips}
                activeChipId={wbPrimitiveFilter}
                onSelectChip={setWbPrimitiveFilter}
                viewMode={wbViewMode}
                onViewModeChange={setWbViewMode}
                rightExtra={
                  <input
                    type="search"
                    value={wbQuery}
                    onChange={(e) => setWbQuery(e.target.value)}
                    placeholder="Tìm tên Primitive..."
                    className="px-2.5 py-1 rounded border border-zinc-200 text-xs bg-white"
                  />
                }
              />
            );
          })()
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
      inspectorOpen={inspectorOpen}
      onToggleInspector={onToggleInspector}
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
