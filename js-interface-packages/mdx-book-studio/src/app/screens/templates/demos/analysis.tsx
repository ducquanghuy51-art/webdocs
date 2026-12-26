import type { ReactElement } from "react";
import {
  BookSplitComparisonSection,
  bookSplitComparisonProfile,
  BookPillarGridSection,
  bookPillarGridProfile,
  BookVisualSpotlightSection,
  bookVisualSpotlightProfile,
  BookTimelineEvolutionSection,
  bookTimelineEvolutionProfile,
  BookDataStoryChartSection,
  bookDataStoryChartProfile,
  BookProcessFrameworkSection,
  bookProcessFrameworkProfile,
} from "../../../../lib/book/templates/analysis/index";

export const ANALYSIS_TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  "split-comparison": () => <BookSplitComparisonSection {...bookSplitComparisonProfile.samples.typical} />,
  "pillar-grid": () => <BookPillarGridSection {...bookPillarGridProfile.samples.typical} />,
  "visual-spotlight": () => <BookVisualSpotlightSection {...bookVisualSpotlightProfile.samples.typical} />,
  "timeline-evolution": () => <BookTimelineEvolutionSection {...bookTimelineEvolutionProfile.samples.typical} />,
  "data-story-chart": () => <BookDataStoryChartSection {...bookDataStoryChartProfile.samples.typical} />,
  "process-framework": () => <BookProcessFrameworkSection {...bookProcessFrameworkProfile.samples.typical} />,
};
