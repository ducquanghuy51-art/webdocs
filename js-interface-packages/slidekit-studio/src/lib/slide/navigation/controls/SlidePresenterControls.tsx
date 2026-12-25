'use client';

export interface SlidePresenterControlsProps {
  readonly currentSlide: number;
  readonly totalSlides: number;
  readonly onPrev?: () => void;
  readonly onNext?: () => void;
}

export function SlidePresenterControls({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
}: SlidePresenterControlsProps) {
  return (
    <div data-part="slide-presenter-controls" className="inline-flex items-center gap-2 text-xs">
      <button type="button" onClick={onPrev} disabled={currentSlide <= 0} aria-label="Slide trước">
        ‹
      </button>
      <span>{currentSlide + 1} / {Math.max(1, totalSlides)}</span>
      <button type="button" onClick={onNext} disabled={currentSlide >= totalSlides - 1} aria-label="Slide tiếp">
        ›
      </button>
    </div>
  );
}
