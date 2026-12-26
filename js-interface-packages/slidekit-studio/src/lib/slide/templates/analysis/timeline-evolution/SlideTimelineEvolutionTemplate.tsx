'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { SlideTimelineRail } from '../../../../primitives/diagrams/SlideTimelineRail';
import { contentParts } from '../../opening/content';
import { isSparse, SparseStage } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { timelineEvolutionProfile } from './profile';

export type SlideTimelineEvolutionTemplateProps = TemplateProps<'slide', 'timeline-evolution'>;

/** Mỗi bước mở một mốc; khối hình là `TimelineRail`. */
function TimelineEvolutionBody({ milestones }: SlideTimelineEvolutionTemplateProps) {
  const items = milestones.map((milestone, index) => {
    const parts = contentParts(milestone);
    const extra = typeof milestone === 'string' ? { time: String(index + 1) } : milestone;
    return { ...extra, title: parts.title, detail: parts.detail };
  });
  if (isSparse(items.length, items.flatMap((item) => [item.title, item.detail]))) {
    return (
      <SparseStage
        label="Các mốc"
        connector="—"
        items={items.map((item) => ({ mark: item.time, title: item.title, detail: item.detail }))}
      />
    );
  }
  /* Phóng khối sơ đồ cho đủ lớn khi chiếu; ít mốc thì phóng nhiều hơn. */
  return (
    <div style={{ zoom: items.length > 4 ? 1.2 : 1.4 }}>
      <SlideTimelineRail items={items} stepSync style={{ backgroundColor: 'transparent', border: 'none', padding: 0 }} />
    </div>
  );
}

export const SlideTimelineEvolutionTemplate = defineSlideTemplate(timelineEvolutionProfile, TimelineEvolutionBody);
