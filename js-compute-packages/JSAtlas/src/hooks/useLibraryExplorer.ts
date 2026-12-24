import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_LIBRARY_ID,
  JS_LIBRARIES,
  findGroupLocationInLibrary,
  getLibraryById,
  getLoadedLibraryById,
  loadLibraryById,
  resolveItemInLibrary,
} from '../data/libraries';
import type { JsLibrary } from '../types/atlas';

export type AtlasViewMode = 'public' | 'dev';
export type AtlasOutputFilter = 'all' | 'svg' | 'table' | 'compute';

interface ParsedHash {
  isEcosystem: boolean;
  isExamples: boolean;
  libraryId: string;
  itemId: string | null;
  exampleId: string | null;
}

const KNOWN_LIBRARY_IDS = new Set(JS_LIBRARIES.map((l) => l.id));

function parseAtlasHash(rawHash: string): ParsedHash {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'ecosystem') {
    return {
      isEcosystem: cleaned === 'ecosystem',
      isExamples: false,
      libraryId: DEFAULT_LIBRARY_ID,
      itemId: null,
      exampleId: null,
    };
  }
  const [first, ...rest] = cleaned.split('/');
  const pkg = decodeURIComponent(first ?? '');
  if (!KNOWN_LIBRARY_IDS.has(pkg)) {
    return {
      isEcosystem: false,
      isExamples: false,
      libraryId: DEFAULT_LIBRARY_ID,
      itemId: null,
      exampleId: null,
    };
  }
  if (rest[0] === 'examples') {
    const exPart = rest.length > 1 ? decodeURIComponent(rest.slice(1).join('/')) : null;
    return {
      isEcosystem: false,
      isExamples: true,
      libraryId: pkg,
      itemId: null,
      exampleId: exPart && exPart.length > 0 ? exPart : null,
    };
  }
  const itemPart = rest.length > 0 ? decodeURIComponent(rest.join('/')) : null;
  return {
    isEcosystem: false,
    isExamples: false,
    libraryId: pkg,
    itemId: itemPart && itemPart.length > 0 ? itemPart : null,
    exampleId: null,
  };
}

function buildAtlasHash(
  isEcosystem: boolean,
  isExamples: boolean,
  libraryId: string,
  itemId: string | null,
  exampleId: string | null
): string {
  if (isEcosystem) return '#/ecosystem';
  if (isExamples) {
    if (exampleId) {
      return `#/${encodeURIComponent(libraryId)}/examples/${encodeURIComponent(exampleId)}`;
    }
    return `#/${encodeURIComponent(libraryId)}/examples`;
  }
  if (itemId) return `#/${encodeURIComponent(libraryId)}/${encodeURIComponent(itemId)}`;
  return `#/${encodeURIComponent(libraryId)}`;
}

export function useLibraryExplorer() {
  const initial = useMemo(() => parseAtlasHash(typeof window !== 'undefined' ? window.location.hash : ''), []);
  const [isEcosystemView, setIsEcosystemView] = useState<boolean>(initial.isEcosystem);
  const [isExamplesView, setIsExamplesView] = useState<boolean>(initial.isExamples);
  const [activeLibraryId, setActiveLibraryId] = useState<string>(initial.libraryId);
  const [loadedLibraries, setLoadedLibraries] = useState<Record<string, JsLibrary>>({});
  const [expandedMajorGroupIds, setExpandedMajorGroupIds] = useState<Set<string>>(() => new Set());
  const [expandedGroupIds, setExpandedGroupIds] = useState<Set<string>>(() => new Set());
  const [selectedItemId, setSelectedItemId] = useState<string | null>(initial.itemId);
  const [selectedExampleId, setSelectedExampleId] = useState<string | null>(initial.exampleId);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<AtlasViewMode>('public');
  const [outputFilter, setOutputFilter] = useState<AtlasOutputFilter>('all');

  // Sync URL hash -> state on browser back/forward
  useEffect(() => {
    function handleHashChange() {
      const parsed = parseAtlasHash(window.location.hash);
      setIsEcosystemView(parsed.isEcosystem);
      setIsExamplesView(parsed.isExamples);
      setActiveLibraryId(parsed.libraryId);
      setSelectedItemId(parsed.itemId);
      setSelectedExampleId(parsed.exampleId);
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync state -> URL hash
  useEffect(() => {
    const targetHash = buildAtlasHash(
      isEcosystemView,
      isExamplesView,
      activeLibraryId,
      selectedItemId,
      selectedExampleId
    );
    if (typeof window !== 'undefined' && window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [isEcosystemView, isExamplesView, activeLibraryId, selectedItemId, selectedExampleId]);

  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoadError(null);
    if (getLoadedLibraryById(activeLibraryId)) return;
    loadLibraryById(activeLibraryId).then(
      (lib) => {
        if (!cancelled) setLoadedLibraries((prev) => ({ ...prev, [lib.id]: lib }));
      },
      (error: unknown) => {
        if (!cancelled) setLoadError(error instanceof Error ? error.message : String(error));
      }
    );
    return () => {
      cancelled = true;
    };
  }, [activeLibraryId]);

  const activeLibrary = useMemo(
    () => loadedLibraries[activeLibraryId] ?? getLibraryById(activeLibraryId),
    [loadedLibraries, activeLibraryId]
  );

  const resolvedLocation = useMemo(
    () => resolveItemInLibrary(activeLibrary, selectedItemId),
    [activeLibrary, selectedItemId]
  );

  // Auto-expand sidebar group when arriving directly via hash URL
  useEffect(() => {
    if (resolvedLocation.majorGroup && resolvedLocation.group) {
      setExpandedMajorGroupIds((prev) => {
        if (prev.has(resolvedLocation.majorGroup!.id)) return prev;
        return new Set(prev).add(resolvedLocation.majorGroup!.id);
      });
      setExpandedGroupIds((prev) => {
        if (prev.has(resolvedLocation.group!.id)) return prev;
        return new Set(prev).add(resolvedLocation.group!.id);
      });
    }
  }, [resolvedLocation.majorGroup, resolvedLocation.group]);

  function selectLibrary(libraryId: string) {
    setIsEcosystemView(false);
    setIsExamplesView(false);
    setSelectedExampleId(null);
    if (libraryId === activeLibraryId) {
      setSelectedItemId(null);
      return;
    }
    setActiveLibraryId(libraryId);
    setExpandedMajorGroupIds(new Set());
    setExpandedGroupIds(new Set());
    setSelectedItemId(null);
    setSearchQuery('');
  }

  function openEcosystemDashboard() {
    setIsEcosystemView(true);
    setIsExamplesView(false);
    setSelectedItemId(null);
    setSelectedExampleId(null);
  }

  function openExamples(exampleId?: string) {
    setIsEcosystemView(false);
    setIsExamplesView(true);
    setSelectedItemId(null);
    setSelectedExampleId(exampleId ?? null);
  }

  function toggleMajorGroup(majorGroupId: string) {
    setExpandedMajorGroupIds((prev) => {
      const next = new Set(prev);
      if (next.has(majorGroupId)) next.delete(majorGroupId);
      else next.add(majorGroupId);
      return next;
    });
  }

  function toggleGroup(groupId: string) {
    setExpandedGroupIds((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  }

  function openGroup(groupId: string) {
    const loc = findGroupLocationInLibrary(activeLibrary, groupId);
    if (!loc) return;
    setExpandedMajorGroupIds((prev) => new Set(prev).add(loc.majorGroupId));
    setExpandedGroupIds((prev) => new Set(prev).add(loc.groupId));
  }

  function selectItem(itemId: string) {
    setIsEcosystemView(false);
    setIsExamplesView(false);
    setSelectedExampleId(null);
    const loc = resolveItemInLibrary(activeLibrary, itemId);
    if (loc.majorGroup && loc.group) {
      setExpandedMajorGroupIds((prev) => new Set(prev).add(loc.majorGroup!.id));
      setExpandedGroupIds((prev) => new Set(prev).add(loc.group!.id));
    }
    setSelectedItemId(itemId);
  }

  function clearSelectedItem() {
    setIsEcosystemView(false);
    setIsExamplesView(false);
    setSelectedItemId(null);
    setSelectedExampleId(null);
  }

  const libraryExamples = activeLibrary.examples ?? [];
  const selectedExample = isExamplesView
    ? libraryExamples.find((ex) => ex.id === selectedExampleId) ?? libraryExamples[0]
    : undefined;

  return {
    activeLibrary,
    loadError,
    isLibraryLoading: !loadError && activeLibrary.majorGroups.length === 0,
    isEcosystemView,
    isExamplesView,
    openEcosystemDashboard,
    openExamples,
    expandedMajorGroupIds,
    expandedGroupIds,
    selectedMajorGroup: resolvedLocation.majorGroup,
    selectedGroup: resolvedLocation.group,
    selectedItem: resolvedLocation.item,
    selectedItemId,
    selectedExample,
    selectedExampleId: selectedExample?.id ?? selectedExampleId,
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
  };
}
