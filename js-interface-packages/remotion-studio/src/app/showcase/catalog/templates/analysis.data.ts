import {templateFieldNames, type TemplateId, type TemplateProfile} from '@webdocs/domain-visuals/contracts';
import {
  dataStoryChartProfile,
  pillarGridProfile,
  processFrameworkProfile,
  splitComparisonProfile,
  timelineEvolutionProfile,
  visualSpotlightProfile,
} from '../../../../lib/video/templates/analysis';
import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./analysis.demos');

/** Mô tả, ví dụ và bảng props của trang demo lấy thẳng từ hồ sơ. */
function item<Id extends TemplateId>(
  purpose: Id,
  componentName: string,
  order: number,
  profile: TemplateProfile<'video', Id>,
  loadDemo: Parameters<typeof createTemplateItem>[0]['loadDemo'],
): RawShowcaseItem {
  const {required} = templateFieldNames('video', purpose);
  return createTemplateItem({
    purpose,
    componentName,
    order,
    loadDemo,
    contract: {
      summary: profile.purposeVi,
      durationInFrames: profile.rules.enterFrames + profile.rules.holdFrames,
      usageCode: profile.docs.jsx,
      props: ['title', ...Object.keys(profile.fields)].map((name) => ({
        name,
        type: name === 'title' || name === 'figureCaption' ? 'string' : 'dữ liệu',
        defaultValue: name === 'title' || (required as readonly string[]).includes(name) ? 'bắt buộc' : 'tùy chọn',
        description: (profile.fields as Record<string, string>)[name] ?? 'Tiêu đề chính của cảnh.',
      })),
    },
  });
}

export const TEMPLATES_ANALYSIS_ITEMS: readonly RawShowcaseItem[] = [
  item('split-comparison', 'VideoSplitComparisonScene', 3330, splitComparisonProfile, () => demos().then((m) => m.VideoSplitComparisonSceneDemo)),
  item('pillar-grid', 'VideoPillarGridScene', 3340, pillarGridProfile, () => demos().then((m) => m.VideoPillarGridSceneDemo)),
  item('visual-spotlight', 'VideoVisualSpotlightScene', 3350, visualSpotlightProfile, () => demos().then((m) => m.VideoVisualSpotlightSceneDemo)),
  item('timeline-evolution', 'VideoTimelineEvolutionScene', 3360, timelineEvolutionProfile, () => demos().then((m) => m.VideoTimelineEvolutionSceneDemo)),
  item('data-story-chart', 'VideoDataStoryChartScene', 3370, dataStoryChartProfile, () => demos().then((m) => m.VideoDataStoryChartSceneDemo)),
  item('process-framework', 'VideoProcessFrameworkScene', 3380, processFrameworkProfile, () => demos().then((m) => m.VideoProcessFrameworkSceneDemo)),
];
