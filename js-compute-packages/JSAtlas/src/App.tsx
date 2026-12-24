import { useState } from 'react';
import { ApiDetail } from './components/detail/ApiDetail';
import { EcosystemDashboard } from './components/ecosystem/EcosystemDashboard';
import { LibraryExamplesView } from './components/examples/LibraryExamplesView';
import { TopBar } from './components/layout/TopBar';
import { LibraryOverview } from './components/overview/LibraryOverview';
import { Sidebar } from './components/sidebar/Sidebar';
import { JS_LIBRARIES } from './data/libraries';
import { useLibraryExplorer } from './hooks/useLibraryExplorer';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const {
    activeLibrary,
    isEcosystemView,
    isExamplesView,
    openEcosystemDashboard,
    openExamples,
    expandedMajorGroupIds,
    expandedGroupIds,
    selectedMajorGroup,
    selectedGroup,
    selectedItem,
    selectedItemId,
    selectedExample,
    selectedExampleId,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    outputFilter,
    setOutputFilter,
    selectLibrary,
    toggleMajorGroup,
    toggleGroup,
    openGroup,
    selectItem,
    clearSelectedItem,
  } = useLibraryExplorer();

  return (
    <div className="atlas-shell h-screen overflow-hidden flex">
      <Sidebar
        libraries={JS_LIBRARIES}
        activeLibrary={activeLibrary}
        expandedMajorGroupIds={expandedMajorGroupIds}
        expandedGroupIds={expandedGroupIds}
        selectedItemId={selectedItemId}
        isExamplesView={isExamplesView}
        selectedExampleId={selectedExampleId}
        searchQuery={searchQuery}
        viewMode={viewMode}
        outputFilter={outputFilter}
        onSelectLibrary={selectLibrary}
        onSearchChange={setSearchQuery}
        onOutputFilterChange={setOutputFilter}
        onToggleMajorGroup={toggleMajorGroup}
        onToggleGroup={toggleGroup}
        onSelectItem={selectItem}
        onOpenExamples={openExamples}
        onGoHome={clearSelectedItem}
        onOpenEcosystem={openEcosystemDashboard}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <TopBar
          library={activeLibrary}
          isEcosystemView={isEcosystemView}
          isExamplesView={isExamplesView}
          majorGroup={selectedMajorGroup}
          group={selectedGroup}
          item={selectedItem}
          example={selectedExample}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          isDark={isDark}
          isMobileSidebarOpen={isMobileSidebarOpen}
          onToggleTheme={toggleTheme}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onGoLibraryOverview={clearSelectedItem}
          onOpenEcosystem={openEcosystemDashboard}
          onOpenExamples={() => openExamples()}
        />

        <main className="flex-1 overflow-y-auto">
          {isEcosystemView ? (
            <EcosystemDashboard
              libraries={JS_LIBRARIES}
              onSelectLibrary={selectLibrary}
            />
          ) : isExamplesView ? (
            <LibraryExamplesView
              library={activeLibrary}
              selectedExample={selectedExample}
              onSelectExample={(exampleId) => openExamples(exampleId)}
              onSelectItem={selectItem}
              onBackToOverview={clearSelectedItem}
            />
          ) : selectedItem ? (
            <ApiDetail
              library={activeLibrary}
              majorGroup={selectedMajorGroup}
              group={selectedGroup}
              item={selectedItem}
              onSelectItem={selectItem}
            />
          ) : (
            <LibraryOverview
              activeLibrary={activeLibrary}
              onOpenGroup={(groupId) => {
                openGroup(groupId);
                setIsMobileSidebarOpen(true);
              }}
              onSelectItem={selectItem}
              onOpenEcosystem={openEcosystemDashboard}
              onOpenExamples={() => openExamples()}
            />
          )}
        </main>
      </div>
    </div>
  );
}
