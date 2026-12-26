import { DOMAIN_CATALOG_METADATA } from '@webdocs/domain-visuals/catalog';
import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import { SlideCoreRendererShell } from '../../../lib/domains/shared/slide-shell';
import { SlideThemeProvider } from '../../../lib/core/tokens';

export interface DomainStageProps {
  readonly itemId: string;
  readonly activeThemeId: CanonicalShellThemeId;
  readonly data: Record<string, unknown>;
  readonly animateOnStep: boolean;
  readonly step: number;
}

export function DomainStage({ itemId, activeThemeId, data, animateOnStep, step }: DomainStageProps) {
  const dom = DOMAIN_CATALOG_METADATA.find((d) => d.id === itemId);
  if (!dom) return null;
  return (
    <SlideThemeProvider theme={activeThemeId}>
      {/* Hình có bề rộng cố định: co theo sân khấu để không bị cắt khi hẹp. */}
      <div className="flex justify-center p-4 [&>*]:min-w-0 [&>*>svg]:h-auto [&>*>svg]:max-w-full">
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
