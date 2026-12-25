import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import { PRIMITIVE_REGISTRY } from '../../../lib/primitives/shared/registry';
import { SlideThemeProvider } from '../../../lib/slide/themes';
import { PrimitiveRenderer } from '../../components/PrimitivesLab/PrimitiveRenderer';

export interface PrimitiveStageProps {
  readonly itemId: string;
  readonly activeThemeId: CanonicalShellThemeId;
}

export function PrimitiveStage({ itemId, activeThemeId }: PrimitiveStageProps) {
  const prim = PRIMITIVE_REGISTRY.find((p) => p.id === itemId);
  if (prim) {
    return (
      <SlideThemeProvider theme={activeThemeId}>
        <div className="p-4">
          <PrimitiveRenderer
            entry={prim}
            surface={
              activeThemeId === 'modern'
                ? 'kinetic'
                : activeThemeId === 'chalkboard' || activeThemeId === 'blueprint'
                  ? 'blueprint'
                  : 'editorial'
            }
            datasetPreset="ml-eval"
            propOverrides={{}}
            stepSync={false}
            printMode={false}
          />
        </div>
      </SlideThemeProvider>
    );
  }
  return null;
}
