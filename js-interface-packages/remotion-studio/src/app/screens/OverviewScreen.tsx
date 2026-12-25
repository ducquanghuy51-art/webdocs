import {DOMAIN_CATALOG_METADATA} from '@webdocs/domain-visuals/catalog';
import {StudioOverview} from '@webdocs/studio-shell';
import {SLOT_ITEMS} from '../studio/slots';
import type {StudioApp} from '../studio/useStudioApp';

export default function OverviewScreen({app}: {app: StudioApp}) {
  const {templateItems, templateGroups, examplesCount, handleSelectPillar, handleSelectComponentSlot, handleSelectItem} = app;

  return (
    <StudioOverview
      studio="remotion"
      counts={{
        examples: examplesCount,
        domains: DOMAIN_CATALOG_METADATA.length,
        primitives: SLOT_ITEMS.primitives.length,
        layouts: SLOT_ITEMS.layouts.length,
        compute: SLOT_ITEMS.compute.length,
      }}
      templateIds={templateGroups.map((group) => group.purpose)}
      onOpenSection={(id) => (id === 'examples' ? handleSelectPillar('examples') : handleSelectComponentSlot(id))}
      onOpenTemplate={(purpose) => {
        const item = templateItems.find((template) => template.templatePurpose === purpose);
        if (!item) return;
        handleSelectPillar('templates');
        handleSelectItem(item);
      }}
    />
  );
}
