import '@lib/core/tokens/fonts.css';
import '@lib/core/katex.css';
import '@webdocs/domain-visuals/styles/dv-katex.css';
import {holdRenderForThemeFonts} from '@lib/core';
import {registerRoot} from 'remotion';
import {RemotionRoot} from './Root';

holdRenderForThemeFonts();

// Register the root Remotion composition
registerRoot(RemotionRoot);
