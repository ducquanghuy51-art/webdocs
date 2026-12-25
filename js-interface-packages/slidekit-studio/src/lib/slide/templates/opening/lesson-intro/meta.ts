import type { SlidePurposeMeta } from '../../../../core/types';

export const lessonIntroMeta: SlidePurposeMeta = {
  purpose: 'lesson-intro',
  label: 'Lesson Intro',
  viLabel: 'Mở đầu bài học',
  description:
    'Nhóm slide mở đầu tiết học hoặc chuyên đề: giới thiệu số thứ tự bài, tiêu đề trọng tâm, mục tiêu học tập và thông tin học phần.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'lesson-intro/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'LessonIntroEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'lesson-intro/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'LessonIntroKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'lesson-intro/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'LessonIntroBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
