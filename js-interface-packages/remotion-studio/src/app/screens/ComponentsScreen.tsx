import type {StudioApp} from '../studio/useStudioApp';
import {renderCanonicalDomainsWorkbench} from './canonicalDomainsWorkbench';
import {renderComponentLibraryWorkbench} from './componentLibraryWorkbench';

/** Hai nhánh dùng chung một StudioComponentWorkbench để giữ bộ lọc mức đồng bộ khi chuyển ngăn. */
export default function ComponentsScreen({app}: {app: StudioApp}) {
  return app.componentSlot === 'domains' && !app.showNativeDomains
    ? renderCanonicalDomainsWorkbench(app)
    : renderComponentLibraryWorkbench(app);
}
