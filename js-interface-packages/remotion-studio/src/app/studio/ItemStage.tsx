import {FocusStageView} from '../showcase/components/FocusStageView';
import type {ShowcaseItem} from '../showcase/registry';
import type {StudioApp} from './useStudioApp';

/** Khung phát của mục Showcase, nối sẵn với trạng thái Studio. */
export function ItemStage({app, item}: {app: StudioApp; item: ShowcaseItem}) {
  const {
    setScreen,
    canonicalTheme,
    copiedId,
    previewAspect,
    setPreviewAspect,
    showHudOverlay,
    setShowHudOverlay,
    renderMode,
    setRenderMode,
    staticFrame,
    setStaticFrame,
    setIsCodeOpen,
    filteredItems,
    handleSelectItem,
    handleCopyUsage,
    activeIndex,
    hasPrev,
    hasNext,
  } = app;

  return (
    <FocusStageView
      embedded
      item={item}
      hasPrev={hasPrev}
      hasNext={hasNext}
      onPrev={() => {
        if (hasPrev) handleSelectItem(filteredItems[activeIndex - 1]);
      }}
      onNext={() => {
        if (hasNext) handleSelectItem(filteredItems[activeIndex + 1]);
      }}
      onBackToGallery={() => setScreen('gallery')}
      previewTheme={canonicalTheme}
      previewAspect={previewAspect}
      onPreviewAspectChange={setPreviewAspect}
      showHudOverlay={showHudOverlay}
      onToggleHudOverlay={() => setShowHudOverlay((prev) => !prev)}
      renderMode={renderMode}
      onToggleRenderMode={() =>
        setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
      }
      staticFrame={staticFrame}
      onStaticFrameChange={setStaticFrame}
      isCopied={copiedId === item.id}
      onCopyUsage={handleCopyUsage}
      onOpenCodeDialog={() => setIsCodeOpen(true)}
    />
  );
}
