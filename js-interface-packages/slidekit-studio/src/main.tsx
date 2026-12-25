import {createRoot} from 'react-dom/client';
import 'katex/dist/katex.min.css';
import '@webdocs/domain-visuals/styles/dv-katex.css';
import './lib/core/tokens/fonts.css';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
