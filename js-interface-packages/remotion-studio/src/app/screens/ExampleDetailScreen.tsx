import {StudioExampleDetailView} from '@webdocs/studio-shell';
import {ItemStage} from '../studio/ItemStage';
import type {StudioApp} from '../studio/useStudioApp';

export default function ExampleDetailScreen({app}: {app: StudioApp}) {
  const {setScreen, activeItem, filteredItems, handleSelectItem, activeIndex, hasPrev, hasNext} = app;

  return (
    <div style={{ height: 'calc(100vh - 114px)', minHeight: 460 }}>
      <StudioExampleDetailView
        title={activeItem.name}
        backLabel="← Quay lại Gallery"
        onBack={() => setScreen('gallery')}
        badges={[activeItem.subgroupLabel, `${activeItem.width}×${activeItem.height}`]}
        metaText={`${activeItem.fps} fps · ${activeItem.durationInFrames}f`}
        hasPrev={hasPrev}
        hasNext={hasNext}
        onPrev={() => {
          if (hasPrev) handleSelectItem(filteredItems[activeIndex - 1]);
        }}
        onNext={() => {
          if (hasNext) handleSelectItem(filteredItems[activeIndex + 1]);
        }}
        codeSources={{
          compute: activeItem.compatibleCommands.length > 0
            ? `// Các lệnh js-compute tương thích:\n${activeItem.compatibleCommands.map((c) => `import { ${c} } from '...';`).join('\n')}`
            : '// Ví dụ trình diễn thuần UI hoặc dùng @lib/core.',
          interface: activeItem.usageCode || `<${activeItem.name} />`,
          mdx: `import { ${activeItem.name} } from '@webdocs/remotion-studio/examples';\n\n<${activeItem.name} />`,
          runtime: JSON.stringify(
            {
              id: activeItem.id,
              filePath: activeItem.filePath,
              width: activeItem.width,
              height: activeItem.height,
              fps: activeItem.fps,
              durationInFrames: activeItem.durationInFrames,
            },
            null,
            2,
          ),
        }}
        codeFilenameMap={{
          compute: `${activeItem.id}.compute.ts`,
          interface: `${activeItem.id}.tsx`,
          mdx: `${activeItem.id}.mdx`,
          runtime: `${activeItem.id}.meta.json`,
        }}
      >
        <ItemStage app={app} item={activeItem} />
      </StudioExampleDetailView>
    </div>
  );
}
