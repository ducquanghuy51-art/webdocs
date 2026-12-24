import type { JsApiItem, JsGroup, JsLibrary, JsMajorGroup } from '../../types/atlas';
import { fastgeoLibrary } from './fastgeo';
import { LIBRARY_MANIFEST } from './manifest';

/** Thư viện chưa tải: metadata lấy từ manifest sinh bởi sync, không chép tay. */
const stubLibraries: JsLibrary[] = LIBRARY_MANIFEST.map((entry) =>
  entry.id === fastgeoLibrary.id
    ? fastgeoLibrary
    : {
        id: entry.id,
        name: entry.name,
        packageName: entry.packageName,
        version: entry.version,
        description: entry.description,
        majorGroups: [],
      }
);

export const JS_LIBRARIES: JsLibrary[] = stubLibraries;

export const DEFAULT_LIBRARY_ID = fastgeoLibrary.id;

const loadedLibrariesMap = new Map<string, JsLibrary>([[fastgeoLibrary.id, fastgeoLibrary]]);

const libraryLoaders: Record<string, () => Promise<JsLibrary>> = {
  fastgeo: async () => fastgeoLibrary,
  fastcalc: async () => (await import('./fastcalc')).fastcalcLibrary,
  fastgraph: async () => (await import('./fastgraph')).fastgraphLibrary,
  faststats: async () => (await import('./faststats')).faststatsLibrary,
  fastmechanicdynamics: async () => (await import('./fastmechanicdynamics')).fastmechanicdynamicsLibrary,
  fastthermodynamics: async () => (await import('./fastthermodynamics')).fastthermodynamicsLibrary,
  fastelectromagnetics: async () => (await import('./fastelectromagnetics')).fastelectromagneticsLibrary,
  fastnuclearquantum: async () => (await import('./fastnuclearquantum')).fastnuclearquantumLibrary,
  fastgeneralchemistry: async () => (await import('./fastgeneralchemistry')).fastgeneralchemistryLibrary,
  fastinorganicchemistry: async () => (await import('./fastinorganicchemistry')).fastinorganicchemistryLibrary,
  fastorganicchemistry: async () => (await import('./fastorganicchemistry')).fastorganicchemistryLibrary,
  fastappliedchemistry: async () => (await import('./fastappliedchemistry')).fastappliedchemistryLibrary,
};

export function getLibraryById(libraryId: string): JsLibrary {
  return (
    loadedLibrariesMap.get(libraryId) ??
    stubLibraries.find((l) => l.id === libraryId) ??
    fastgeoLibrary
  );
}

export function getLoadedLibraryById(libraryId: string): JsLibrary | undefined {
  return loadedLibrariesMap.get(libraryId);
}

export async function loadLibraryById(libraryId: string): Promise<JsLibrary> {
  const existing = loadedLibrariesMap.get(libraryId);
  if (existing) return existing;
  const loader = libraryLoaders[libraryId];
  if (!loader) return fastgeoLibrary;
  const loaded = await loader();
  loadedLibrariesMap.set(libraryId, loaded);
  return loaded;
}

export function countMajorGroupItems(majorGroup: JsMajorGroup): number {
  return majorGroup.groups.reduce((sum, g) => sum + g.items.length, 0);
}

/** Định nghĩa đếm duy nhất: export public có giá trị runtime (không tính type, internal). */
export function countRuntimeApis(library: JsLibrary): number {
  return LIBRARY_MANIFEST.find((entry) => entry.id === library.id)?.runtimeApiCount ?? 0;
}

export function countLibraryGroups(library: JsLibrary): number {
  return library.majorGroups.reduce((sum, mg) => sum + mg.groups.length, 0);
}

export function resolveItemInLibrary(
  library: JsLibrary,
  itemId: string | null
): {
  majorGroup: JsMajorGroup | undefined;
  group: JsGroup | undefined;
  item: JsApiItem | undefined;
} {
  if (!itemId) {
    return { majorGroup: undefined, group: undefined, item: undefined };
  }
  for (const majorGroup of library.majorGroups) {
    for (const group of majorGroup.groups) {
      const found = group.items.find((it) => it.id === itemId);
      if (found) {
        return { majorGroup, group, item: found };
      }
    }
  }
  return { majorGroup: undefined, group: undefined, item: undefined };
}

export function findGroupLocationInLibrary(
  library: JsLibrary,
  groupId: string
): { majorGroupId: string; groupId: string } | undefined {
  for (const majorGroup of library.majorGroups) {
    if (majorGroup.groups.some((g) => g.id === groupId)) {
      return { majorGroupId: majorGroup.id, groupId };
    }
  }
  return undefined;
}
