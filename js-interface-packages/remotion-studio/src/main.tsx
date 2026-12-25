import {createRoot} from 'react-dom/client';
import '@lib/core/katex.css';
import '@webdocs/domain-visuals/styles/dv-katex.css';
import App from './App.tsx';
import {TemplateGeometryAuditHarness} from './app/audit/TemplateGeometryAuditHarness.tsx';
import './index.css';

const isAuditMode =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).has('auditTemplate');

createRoot(document.getElementById('root')!).render(
  isAuditMode ? <TemplateGeometryAuditHarness /> : <App />,
);
