import { useDeferredValue, useMemo } from 'react';
import type { CanonicalShellThemeId } from '@webdocs/studio-shell';
import type { TransitionName } from '../../../lib/core/transitions';
import { StagePreview } from '../../components/StagePreview';
import { resolveSlideProps, type SlidePropsById } from './slide-props';
import { useSlideEntries } from './slide-entries';
import type { SlideIndexItem } from './slide-index';

export interface TemplateStageProps {
  readonly slide: SlideIndexItem;
  readonly themeId: CanonicalShellThemeId;
  readonly propsBySlideId: SlidePropsById;
  readonly onSelectSlideId: (slideId: string) => void;
  readonly transition: TransitionName;
  readonly onTransitionChange: (transition: TransitionName) => void;
  readonly inspectorOpen: boolean;
  readonly onToggleInspector: () => void;
}

export function TemplateStage({
  slide,
  themeId,
  propsBySlideId,
  ...stageProps
}: TemplateStageProps) {
  // Giữ slide đang xem cho tới khi slide mới tải xong. Nếu để Suspense ẩn sân khấu giữa chừng,
  // hiệu ứng rời đi của slide cũ bị ngắt và slide cũ nằm lại dưới slide mới.
  const shownSlide = useDeferredValue(slide);
  const entries = useSlideEntries(shownSlide.purpose);
  const entry = entries.find((item) => item.id === shownSlide.id) ?? entries[0];
  const liveProps = useMemo(
    () => resolveSlideProps(entry, propsBySlideId, themeId),
    [entry, propsBySlideId, themeId],
  );
  return (
    <>
      <StagePreview
        embedded
        entry={entry}
        siblingEntries={entries}
        liveProps={liveProps}
        allPropsBySlideId={propsBySlideId}
        {...stageProps}
      />
      {shownSlide !== slide && (
        <div role="status" className="fixed bottom-10 right-6 z-50 rounded-lg bg-zinc-900 px-3 py-2 text-xs text-white">
          Đang tải template…
        </div>
      )}
    </>
  );
}
