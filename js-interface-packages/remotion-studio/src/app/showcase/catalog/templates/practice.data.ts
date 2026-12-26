import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';
import {stepDerivationProfile} from '../../../../lib/video/templates/practice/step-derivation/profile';
import {codeWalkthroughProfile} from '../../../../lib/video/templates/practice/code-walkthrough/profile';
import {workedExampleProfile} from '../../../../lib/video/templates/practice/worked-example/profile';
import {summaryChecklistProfile} from '../../../../lib/video/templates/practice/summary-checklist/profile';
import {closingQaProfile} from '../../../../lib/video/templates/practice/closing-qa/profile';
import {systemArchitectureProfile} from '../../../../lib/video/templates/practice/system-architecture/profile';

const demos = () => import('./practice.demos');

export const TEMPLATES_PRACTICE_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'step-derivation',
    componentName: 'VideoStepDerivationScene',
    order: 3390,
    loadDemo: () => demos().then((m) => m.VideoStepDerivationSceneDemo),
    contract: {
      summary: stepDerivationProfile.purposeVi,
      durationInFrames: stepDerivationProfile.rules.enterFrames + stepDerivationProfile.rules.holdFrames,
      usageCode: stepDerivationProfile.docs.jsx,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'steps', type: 'ReasoningEntry[]', defaultValue: 'bắt buộc', description: stepDerivationProfile.fields.steps!},
        {name: 'conclusion', type: 'string', defaultValue: 'tùy chọn', description: stepDerivationProfile.fields.conclusion!},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'code-walkthrough',
    componentName: 'VideoCodeWalkthroughScene',
    order: 3400,
    loadDemo: () => demos().then((m) => m.VideoCodeWalkthroughSceneDemo),
    contract: {
      summary: codeWalkthroughProfile.purposeVi,
      durationInFrames: codeWalkthroughProfile.rules.enterFrames + codeWalkthroughProfile.rules.holdFrames,
      usageCode: codeWalkthroughProfile.docs.jsx,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'code', type: 'string', defaultValue: 'bắt buộc', description: codeWalkthroughProfile.fields.code!},
        {name: 'language', type: 'string', defaultValue: 'bắt buộc', description: codeWalkthroughProfile.fields.language!},
        {name: 'codeNotes', type: '{lines, title?, detail?}[]', defaultValue: 'bắt buộc', description: codeWalkthroughProfile.fields.codeNotes!},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'worked-example',
    componentName: 'VideoWorkedExampleScene',
    order: 3410,
    loadDemo: () => demos().then((m) => m.VideoWorkedExampleSceneDemo),
    contract: {
      summary: workedExampleProfile.purposeVi,
      durationInFrames: workedExampleProfile.rules.enterFrames + workedExampleProfile.rules.holdFrames,
      usageCode: workedExampleProfile.docs.jsx,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'problem', type: 'string', defaultValue: 'bắt buộc', description: workedExampleProfile.fields.problem!},
        {name: 'strategy', type: 'ContentEntry', defaultValue: 'tùy chọn', description: workedExampleProfile.fields.strategy!},
        {name: 'steps', type: 'ReasoningEntry[]', defaultValue: 'tùy chọn', description: workedExampleProfile.fields.steps!},
        {name: 'answer', type: 'string', defaultValue: 'tùy chọn', description: workedExampleProfile.fields.answer!},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'summary-checklist',
    componentName: 'VideoSummaryChecklistScene',
    order: 3420,
    loadDemo: () => demos().then((m) => m.VideoSummaryChecklistSceneDemo),
    contract: {
      summary: summaryChecklistProfile.purposeVi,
      durationInFrames: summaryChecklistProfile.rules.enterFrames + summaryChecklistProfile.rules.holdFrames,
      usageCode: summaryChecklistProfile.docs.jsx,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'checklist', type: 'ContentEntry[]', defaultValue: 'bắt buộc', description: summaryChecklistProfile.fields.checklist!},
        {name: 'nextAction', type: 'string', defaultValue: 'tùy chọn', description: summaryChecklistProfile.fields.nextAction!},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'closing-qa',
    componentName: 'VideoClosingQaScene',
    order: 3430,
    loadDemo: () => demos().then((m) => m.VideoClosingQaSceneDemo),
    contract: {
      summary: closingQaProfile.purposeVi,
      durationInFrames: closingQaProfile.rules.enterFrames + closingQaProfile.rules.holdFrames,
      usageCode: closingQaProfile.docs.jsx,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'questions', type: '(string | QuestionItem)[]', defaultValue: 'bắt buộc', description: closingQaProfile.fields.questions!},
        {name: 'lead', type: 'string', defaultValue: 'tùy chọn', description: closingQaProfile.fields.lead!},
        {name: 'instructor', type: 'string', defaultValue: 'tùy chọn', description: closingQaProfile.fields.instructor!},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'system-architecture',
    componentName: 'VideoSystemArchitectureScene',
    order: 3440,
    loadDemo: () => demos().then((m) => m.VideoSystemArchitectureSceneDemo),
    contract: {
      summary: systemArchitectureProfile.purposeVi,
      durationInFrames: systemArchitectureProfile.rules.enterFrames + systemArchitectureProfile.rules.holdFrames,
      usageCode: systemArchitectureProfile.docs.jsx,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'layers', type: '(string | ContentItem)[]', defaultValue: 'bắt buộc', description: systemArchitectureProfile.fields.layers!},
      ],
    },
  }),
];
