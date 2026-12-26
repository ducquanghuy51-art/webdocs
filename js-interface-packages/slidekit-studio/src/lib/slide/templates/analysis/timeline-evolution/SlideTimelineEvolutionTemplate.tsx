'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { SlideTimelineRail } from '../../../../primitives/diagrams/SlideTimelineRail';
import { contentParts } from '../../opening/content';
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
  /* Phóng khối sơ đồ cho đủ lớn khi chiếu; ít mốc thì phóng nhiều hơn. */
  return (
    <div style={{ zoom: items.length > 4 ? 1.2 : 1.4 }}>
      <SlideTimelineRail items={items} stepSync style={{ backgroundColor: 'transparent', border: 'none', padding: 0 }} />
    </div>
  );
}

export const SlideTimelineEvolutionTemplate = defineSlideTemplate(timelineEvolutionProfile, TimelineEvolutionBody);
