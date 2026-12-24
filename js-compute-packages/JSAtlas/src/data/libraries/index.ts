import type { JsApiItem, JsGroup, JsLibrary, JsMajorGroup } from '../../types/atlas';
import { fastgeoLibrary } from './fastgeo';

const stubLibraries: JsLibrary[] = [
  fastgeoLibrary,
  {
    id: 'fastcalc',
    name: 'FastCalc',
    packageName: 'fastcalc',
    version: '2.0.0',
    description:
      'Giải tích hàm số thực (đạo hàm, tích phân, giới hạn, ODE, Taylor) và đồ họa toán học đa driver (SVG, Canvas).',
    majorGroups: [],
  },
  {
    id: 'fastgraph',
    name: 'FastGraph',
    packageName: 'fastgraph',
    version: '2.0.0',
    description:
      'Lý thuyết đồ thị số học chính xác, hình học rời rạc, sinh đề thi THPT 2025+ và driver SVG/Canvas.',
    majorGroups: [],
  },
  {
    id: 'faststats',
    name: 'FastStats',
    packageName: 'faststats',
    version: '2.0.0',
    description:
      'Engine tính toán thống kê xác định với SceneIR, driver SVG/Canvas, bộ theme WCAG và xuất dữ liệu biểu đồ.',
    majorGroups: [],
  },
  {
    id: 'fastmechanicdynamics',
    name: 'FastMechanicDynamics',
    packageName: 'fastmechanicdynamics',
    version: '2.0.0',
    description:
      'Động học, Động lực học chất điểm & vật rắn, Năng lượng–Bảo toàn và Dao động & Sóng cơ kèm SceneIR đa lớp.',
    majorGroups: [],
  },
  {
    id: 'fastthermodynamics',
    name: 'FastThermodynamics',
    packageName: 'fastthermodynamics',
    version: '2.0.0',
    description:
      'Thuyết động học phân tử, khí lý tưởng, nguyên lý I–II nhiệt động lực học, chu trình nhiệt & chuyển thể kèm SceneIR.',
    majorGroups: [],
  },
  {
    id: 'fastelectromagnetics',
    name: 'FastElectromagnetics',
    packageName: 'fastelectromagnetics',
    version: '2.0.0',
    description:
      'Tĩnh điện học, mạch điện DC/AC, từ trường, lực Lorentz, cảm ứng điện từ & sóng điện từ kèm SceneIR.',
    majorGroups: [],
  },
  {
    id: 'fastnuclearquantum',
    name: 'FastNuclearQuantum',
    packageName: 'fastnuclearquantum',
    version: '2.0.0',
    description:
      'Quang điện, mẫu nguyên tử Bohr, tia X, cấu trúc hạt nhân, năng lượng liên kết, phản ứng hạt nhân & phóng xạ kèm SceneIR.',
    majorGroups: [],
  },
  {
    id: 'fastgeneralchemistry',
    name: 'FastGeneralChemistry',
    packageName: 'fastgeneralchemistry',
    version: '2.0.0',
    description:
      'Cấu tạo nguyên tử, bảng tuần hoàn, liên kết hóa học, oxi hóa–khử, nhiệt động học, động hóa học, cân bằng, pH & điện hóa học kèm SceneIR.',
    majorGroups: [],
  },
  {
    id: 'fastinorganicchemistry',
    name: 'FastInorganicChemistry',
    packageName: 'fastinorganicchemistry',
    version: '2.0.0',
    description:
      'Halogen, Nitơ–Lưu huỳnh, Đại cương kim loại, Nhóm IA/IIA, Nước cứng, Kim loại chuyển tiếp & Phức chất kèm SceneIR.',
    majorGroups: [],
  },
  {
    id: 'fastorganicchemistry',
    name: 'FastOrganicChemistry',
    packageName: 'fastorganicchemistry',
    version: '2.0.0',
    description:
      'Hóa học hữu cơ: Hiđrocacbon, Ancol–Phenol, Anđehit–Xeton, Axit–Este–Lipit, Cacbohiđrat, Amin–Amino axit–Peptit, Polime & Phổ IR/MS kèm SceneIR.',
    majorGroups: [],
  },
  {
    id: 'fastappliedchemistry',
    name: 'FastAppliedChemistry',
    packageName: 'fastappliedchemistry',
    version: '2.0.0',
    description:
      'Hóa học ứng dụng: An toàn cháy nổ, Phân bón NPK, Chế biến dầu mỏ, Cơ chế phản ứng hữu cơ, Phức chất VB/CFT & Hóa tin học phòng thí nghiệm kèm SceneIR.',
    majorGroups: [],
  },
];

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

export function countLibraryItems(library: JsLibrary): number {
  if (typeof library.itemCount === 'number' && library.itemCount > 0) {
    return library.itemCount;
  }
  return library.majorGroups.reduce((sum, mg) => sum + countMajorGroupItems(mg), 0);
}

export function countLibraryGroups(library: JsLibrary): number {
  if (typeof library.groupCount === 'number' && library.groupCount > 0) {
    return library.groupCount;
  }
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
