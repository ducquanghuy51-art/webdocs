import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import { SlideCoreRendererShell } from '../../../lib/domains/shared/slide-shell';
import { SlideThemeProvider } from '../../../lib/slide/themes';
import { renderDiagramPreview } from '../../components/DomainCatalog/DomainCatalogStudio';

export interface DomainStageProps {
  readonly itemId: string;
  readonly activeThemeId: CanonicalShellThemeId;
  readonly data: Record<string, unknown>;
  readonly animateOnStep: boolean;
  readonly step: number;
}

export function DomainStage({ itemId, activeThemeId, data, animateOnStep, step }: DomainStageProps) {
  const dom = DOMAIN_CATALOG_METADATA.find((d) => d.id === itemId);
  if (dom) {
    return (
      <SlideThemeProvider theme={activeThemeId}>
        <div className="flex justify-center p-4">
          <SlideCoreRendererShell
            component={dom.id}
            data={data}
            theme={activeThemeId}
            animateOnStep={animateOnStep}
            step={step}
          />
        </div>
      </SlideThemeProvider>
    );
  }
  return (
    <SlideThemeProvider theme={activeThemeId}>
      <div className="flex justify-center p-4">{renderDiagramPreview(itemId)}</div>
    </SlideThemeProvider>
  );
}
