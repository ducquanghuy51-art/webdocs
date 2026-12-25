import type { ReactElement } from "react";
import {
  BookSplitComparisonSection,
  BookPillarGridSection,
  BookVisualSpotlightSection,
  BookTimelineEvolutionSection,
  BookDataStoryChartSection,
  BookProcessFrameworkSection,
} from "../../../../lib/book/templates/analysis/index";

export const ANALYSIS_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "split-comparison": () => <BookSplitComparisonSection />,
  "pillar-grid": () => <BookPillarGridSection />,
  "visual-spotlight": () => <BookVisualSpotlightSection />,
  "timeline-evolution": () => <BookTimelineEvolutionSection />,
  "data-story-chart": () => <BookDataStoryChartSection />,
  "process-framework": () => <BookProcessFrameworkSection />,
};
