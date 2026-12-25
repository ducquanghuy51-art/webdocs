import { CatalogApp } from './app/CatalogApp';
import { SlideGeometryAuditHarness } from './app/audit/SlideGeometryAuditHarness';

export default function App() {
  if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('audit') === 'geometry') {
    return <SlideGeometryAuditHarness />;
  }
  return <CatalogApp />;
}
