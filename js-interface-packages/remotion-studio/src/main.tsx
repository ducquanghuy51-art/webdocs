import {Suspense, lazy} from 'react';
import {createRoot} from 'react-dom/client';
import '@lib/core/tokens/fonts.css';
import '@lib/core/katex.css';
import '@webdocs/domain-visuals/styles/dv-katex.css';
import App from './App.tsx';
import './index.css';

const TemplateGeometryAuditHarness = lazy(() =>
  import('./app/audit/TemplateGeometryAuditHarness.tsx').then((m) => ({
    default: m.TemplateGeometryAuditHarness,
  })),
);

const isAuditMode =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).has('auditTemplate');

createRoot(document.getElementById('root')!).render(
  isAuditMode ? (
    <Suspense fallback={null}>
      <TemplateGeometryAuditHarness />
    </Suspense>
  ) : (
    <App />
  ),
);
