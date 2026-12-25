/** Sinh bởi scripts/sync-sources.mjs. Không sửa tay; sửa ở nguồn rồi chạy `npm run sync`. */
export const STUDIO_NAMES = {
  remotion: {
    name: 'Remotion Studio',
    outputVi: 'Video'
  },
  slidekit: {
    name: 'SlideKit Studio',
    outputVi: 'Slide'
  },
  mdxbook: {
    name: 'MDX-Book Studio',
    outputVi: 'Sách'
  }
} as const;

export const NAV_CATALOG = [
  {
    id: 'studio-switcher',
    labelVi: 'Chuyển studio',
    technicalName: 'Studio Switcher'
  },
  {
    id: 'search',
    labelVi: 'Tìm nhanh',
    technicalName: 'Quick Search'
  },
  {
    id: 'overview',
    labelVi: 'Tổng quan',
    technicalName: 'Overview'
  },
  {
    id: 'examples',
    labelVi: 'Ví dụ',
    technicalName: 'Examples'
  },
  {
    id: 'templates',
    labelVi: 'Mẫu dựng sẵn',
    technicalName: 'Templates'
  },
  {
    id: 'domains',
    labelVi: 'Hình chuyên ngành',
    technicalName: 'Domains'
  },
  {
    id: 'primitives',
    labelVi: 'Khối cơ bản',
    technicalName: 'Primitives'
  },
  {
    id: 'layouts',
    labelVi: 'Bố cục',
    technicalName: 'Layouts'
  },
  {
    id: 'compute',
    labelVi: 'Tính toán',
    technicalName: 'Compute'
  },
  {
    id: 'lab',
    labelVi: 'Phòng thử nghiệm',
    technicalName: 'Studio Lab'
  },
  {
    id: 'dev-mode',
    labelVi: 'Chế độ phát triển',
    technicalName: 'Dev Mode'
  }
] as const;

export const TEMPLATE_CATALOG = [
  {
    id: 'opening',
    labelVi: 'Mở đầu',
    technicalName: 'Opening',
    templates: [
      {
        id: 'lesson-intro',
        labelVi: 'Mở đầu bài học',
        technicalName: 'LessonIntro'
      },
      {
        id: 'agenda-roadmap',
        labelVi: 'Lộ trình & Mục tiêu',
        technicalName: 'AgendaRoadmap'
      },
      {
        id: 'section-divider',
        labelVi: 'Phân tách chương mục',
        technicalName: 'SectionDivider'
      },
      {
        id: 'narrative-hook',
        labelVi: 'Tình huống dẫn nhập',
        technicalName: 'NarrativeHook'
      }
    ]
  },
  {
    id: 'theory',
    labelVi: 'Lý thuyết',
    technicalName: 'Theory',
    templates: [
      {
        id: 'concept-definition',
        labelVi: 'Định nghĩa khái niệm',
        technicalName: 'ConceptDefinition'
      },
      {
        id: 'intuition-analogy',
        labelVi: 'Trực giác & Tương đồng',
        technicalName: 'IntuitionAnalogy'
      },
      {
        id: 'key-takeaway-quote',
        labelVi: 'Điểm nhấn cốt lõi',
        technicalName: 'KeyTakeawayQuote'
      },
      {
        id: 'theorem-proof',
        labelVi: 'Định lý & Chứng minh',
        technicalName: 'TheoremProof'
      },
      {
        id: 'theorem-corollary-edge',
        labelVi: 'Hệ quả, Điều kiện & Phản ví dụ',
        technicalName: 'TheoremCorollary'
      },
      {
        id: 'property-axioms',
        labelVi: 'Hệ tiên đề & Tính chất',
        technicalName: 'PropertyAxioms'
      }
    ]
  },
  {
    id: 'analysis',
    labelVi: 'Phân tích',
    technicalName: 'Analysis',
    templates: [
      {
        id: 'split-comparison',
        labelVi: 'So sánh đối chiếu',
        technicalName: 'SplitComparison'
      },
      {
        id: 'pillar-grid',
        labelVi: 'Lưới trụ cột',
        technicalName: 'PillarGrid'
      },
      {
        id: 'visual-spotlight',
        labelVi: 'Tiêu điểm trực quan',
        technicalName: 'VisualSpotlight'
      },
      {
        id: 'timeline-evolution',
        labelVi: 'Dòng thời gian tiến hóa',
        technicalName: 'TimelineEvolution'
      },
      {
        id: 'data-story-chart',
        labelVi: 'Biểu đồ & Số liệu',
        technicalName: 'DataStoryChart'
      },
      {
        id: 'process-framework',
        labelVi: 'Quy trình & Khung phương pháp',
        technicalName: 'ProcessFramework'
      }
    ]
  },
  {
    id: 'practice',
    labelVi: 'Luyện tập',
    technicalName: 'Practice',
    templates: [
      {
        id: 'step-derivation',
        labelVi: 'Biến đổi từng bước',
        technicalName: 'StepDerivation'
      },
      {
        id: 'code-walkthrough',
        labelVi: 'Giải thích mã nguồn',
        technicalName: 'CodeWalkthrough'
      },
      {
        id: 'worked-example',
        labelVi: 'Ví dụ minh họa có lời giải',
        technicalName: 'WorkedExample'
      },
      {
        id: 'summary-checklist',
        labelVi: 'Tổng kết & Checklist',
        technicalName: 'SummaryChecklist'
      },
      {
        id: 'closing-qa',
        labelVi: 'Kết thúc & Hỏi đáp',
        technicalName: 'ClosingQa'
      },
      {
        id: 'system-architecture',
        labelVi: 'Kiến trúc hệ thống',
        technicalName: 'SystemArchitecture'
      }
    ]
  },
  {
    id: 'stem',
    labelVi: 'Chuyên ngành',
    technicalName: 'STEM',
    templates: [
      {
        id: 'function-analysis',
        labelVi: 'Khảo sát hàm số',
        technicalName: 'FunctionAnalysis'
      },
      {
        id: 'physics-force-diagram',
        labelVi: 'Phân tích lực Vật lý',
        technicalName: 'PhysicsForceDiagram'
      },
      {
        id: 'physics-experiment-lab',
        labelVi: 'Thí nghiệm Vật lý',
        technicalName: 'PhysicsExperimentLab'
      },
      {
        id: 'chemistry-reaction',
        labelVi: 'Phản ứng & Năng lượng Hóa học',
        technicalName: 'ChemistryReaction'
      },
      {
        id: 'chemistry-molecular',
        labelVi: 'Cấu trúc phân tử & Bohr',
        technicalName: 'ChemistryMolecular'
      },
      {
        id: 'algorithm-trace',
        labelVi: 'Vết thực thi thuật toán',
        technicalName: 'AlgorithmTrace'
      }
    ]
  }
] as const;

export const DOMAIN_SUBJECT_CATALOG = [
  {
    id: 'math',
    labelVi: 'Toán học',
    technicalName: 'Math'
  },
  {
    id: 'charts',
    labelVi: 'Thống kê',
    technicalName: 'Statistics'
  },
  {
    id: 'physics',
    labelVi: 'Vật lý',
    technicalName: 'Physics'
  },
  {
    id: 'chemistry',
    labelVi: 'Hóa học',
    technicalName: 'Chemistry'
  },
  {
    id: 'code',
    labelVi: 'Lập trình',
    technicalName: 'Code'
  }
] as const;

export const PRIMITIVE_GROUP_CATALOG = [
  {
    id: 'text',
    labelVi: 'Chữ và công thức',
    technicalName: 'Text'
  },
  {
    id: 'diagram',
    labelVi: 'Sơ đồ',
    technicalName: 'Diagrams'
  },
  {
    id: 'emphasis',
    labelVi: 'Nhấn mạnh',
    technicalName: 'Emphasis'
  },
  {
    id: 'container',
    labelVi: 'Vật chứa',
    technicalName: 'Containers'
  },
  {
    id: 'native',
    labelVi: 'Đặc thù',
    technicalName: 'Native'
  }
] as const;

export const LAYOUT_GROUP_CATALOG = [
  {
    id: 'shell',
    labelVi: 'Khung ngoài',
    technicalName: 'Shell'
  },
  {
    id: 'split',
    labelVi: 'Hai vùng',
    technicalName: 'Split'
  },
  {
    id: 'grid',
    labelVi: 'Lưới',
    technicalName: 'Grid'
  },
  {
    id: 'comparison',
    labelVi: 'Đối chiếu',
    technicalName: 'Comparison'
  },
  {
    id: 'focus',
    labelVi: 'Tiêu điểm',
    technicalName: 'Focus'
  }
] as const;
