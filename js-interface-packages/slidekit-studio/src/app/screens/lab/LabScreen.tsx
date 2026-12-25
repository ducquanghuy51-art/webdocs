import { lazy } from 'react';
import { LazyScreen } from '../../shell/LazyScreen';

const TransitionGalleryStudio = lazy(() =>
  import('../../components/TransitionGallery/TransitionGalleryStudio').then((m) => ({
    default: m.TransitionGalleryStudio,
  })),
);
const AnimationGalleryStudio = lazy(() =>
  import('../../components/AnimationGallery/AnimationGalleryStudio').then((m) => ({
    default: m.AnimationGalleryStudio,
  })),
);
const MdxCompilerLab = lazy(() =>
  import('../../components/MdxCompilerLab').then((m) => ({ default: m.MdxCompilerLab })),
);

export type LabId = 'transitions' | 'animations' | 'mdx-compiler';

const LAB_LOADING_LABELS: Record<LabId, string> = {
  transitions: 'thư viện chuyển cảnh',
  animations: 'thư viện hoạt ảnh',
  'mdx-compiler': 'trình biên dịch MDX',
};

export function LabScreen({ labId }: { readonly labId: LabId }) {
  return (
    <LazyScreen label={LAB_LOADING_LABELS[labId]} resetKey={labId}>
      {labId === 'transitions' && <TransitionGalleryStudio />}
      {labId === 'animations' && <AnimationGalleryStudio />}
      {labId === 'mdx-compiler' && <MdxCompilerLab />}
    </LazyScreen>
  );
}
