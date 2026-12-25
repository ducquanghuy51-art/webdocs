import { lazy } from 'react';
import { CatalogApp } from './app/CatalogApp';
import { LazyScreen } from './app/shell/LazyScreen';

const SlideGeometryAuditHarness = lazy(() =>
  import('./app/audit/SlideGeometryAuditHarness').then((m) => ({
    default: m.SlideGeometryAuditHarness,
  })),
);

export default function App() {
  if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('audit') === 'geometry') {
    return (
      <LazyScreen label="trang kiểm tra hình học">
        <SlideGeometryAuditHarness />
      </LazyScreen>
    );
  }
  return <CatalogApp />;
}
