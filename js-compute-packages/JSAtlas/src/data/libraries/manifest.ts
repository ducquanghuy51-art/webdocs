// Sinh tự động bởi scripts/sync-js-libraries.mjs — không sửa tay.
export interface LibraryManifestEntry {
  id: string;
  name: string;
  packageName: string;
  version: string;
  description: string;
  runtimeApiCount: number;
  typeCount: number;
  internalCount: number;
}

export const LIBRARY_MANIFEST: readonly LibraryManifestEntry[] = [
  {
    "id": "fastgeo",
    "name": "FastGeo",
    "packageName": "fastgeo",
    "version": "2.0.0",
    "description": "Engine hình học giải tích 2D/3D (@fastgeo/core) và tầng vẽ vector đa driver (SVG, Canvas).",
    "runtimeApiCount": 160,
    "typeCount": 132,
    "internalCount": 4
  },
  {
    "id": "fastcalc",
    "name": "FastCalc",
    "packageName": "fastcalc",
    "version": "2.0.0",
    "description": "Giải tích hàm số thực (đạo hàm, tích phân, giới hạn, ODE, Taylor) và đồ họa toán học đa driver (SVG, Canvas).",
    "runtimeApiCount": 175,
    "typeCount": 371,
    "internalCount": 5
  },
  {
    "id": "fastgraph",
    "name": "FastGraph",
    "packageName": "fastgraph",
    "version": "2.0.0",
    "description": "Lý thuyết đồ thị số học chính xác, hình học rời rạc, sinh đề thi THPT 2025+ và driver SVG/Canvas.",
    "runtimeApiCount": 94,
    "typeCount": 131,
    "internalCount": 11
  },
  {
    "id": "faststats",
    "name": "FastStats",
    "packageName": "faststats",
    "version": "2.0.0",
    "description": "Engine tính toán thống kê xác định với SceneIR, driver SVG/Canvas, bộ theme WCAG và xuất dữ liệu biểu đồ.",
    "runtimeApiCount": 110,
    "typeCount": 119,
    "internalCount": 6
  },
  {
    "id": "fastmechanicdynamics",
    "name": "FastMechanicDynamics",
    "packageName": "fastmechanicdynamics",
    "version": "2.0.0",
    "description": "Động học, Động lực học chất điểm & vật rắn, Năng lượng–Bảo toàn và Dao động & Sóng cơ kèm SceneIR đa lớp.",
    "runtimeApiCount": 93,
    "typeCount": 137,
    "internalCount": 3
  },
  {
    "id": "fastthermodynamics",
    "name": "FastThermodynamics",
    "packageName": "fastthermodynamics",
    "version": "2.0.0",
    "description": "Thuyết động học phân tử, khí lý tưởng, nguyên lý I–II nhiệt động lực học, chu trình nhiệt & chuyển thể kèm SceneIR.",
    "runtimeApiCount": 93,
    "typeCount": 96,
    "internalCount": 3
  },
  {
    "id": "fastelectromagnetics",
    "name": "FastElectromagnetics",
    "packageName": "fastelectromagnetics",
    "version": "2.0.0",
    "description": "Tĩnh điện học, mạch điện DC/AC, từ trường, lực Lorentz, cảm ứng điện từ & sóng điện từ kèm SceneIR.",
    "runtimeApiCount": 100,
    "typeCount": 106,
    "internalCount": 3
  },
  {
    "id": "fastnuclearquantum",
    "name": "FastNuclearQuantum",
    "packageName": "fastnuclearquantum",
    "version": "2.0.0",
    "description": "Quang điện, mẫu nguyên tử Bohr, tia X, cấu trúc hạt nhân, năng lượng liên kết, phản ứng hạt nhân & phóng xạ kèm SceneIR.",
    "runtimeApiCount": 90,
    "typeCount": 106,
    "internalCount": 3
  },
  {
    "id": "fastgeneralchemistry",
    "name": "FastGeneralChemistry",
    "packageName": "fastgeneralchemistry",
    "version": "2.0.0",
    "description": "Cấu tạo nguyên tử, bảng tuần hoàn, liên kết hóa học, oxi hóa–khử, nhiệt động học, động hóa học, cân bằng, pH & điện hóa học kèm SceneIR.",
    "runtimeApiCount": 86,
    "typeCount": 94,
    "internalCount": 3
  },
  {
    "id": "fastinorganicchemistry",
    "name": "FastInorganicChemistry",
    "packageName": "fastinorganicchemistry",
    "version": "2.0.0",
    "description": "Halogen, Nitơ–Lưu huỳnh, Đại cương kim loại, Nhóm IA/IIA, Nước cứng, Kim loại chuyển tiếp & Phức chất kèm SceneIR.",
    "runtimeApiCount": 95,
    "typeCount": 119,
    "internalCount": 3
  },
  {
    "id": "fastorganicchemistry",
    "name": "FastOrganicChemistry",
    "packageName": "fastorganicchemistry",
    "version": "2.0.0",
    "description": "Hóa học hữu cơ: Hiđrocacbon, Ancol–Phenol, Anđehit–Xeton, Axit–Este–Lipit, Cacbohiđrat, Amin–Amino axit–Peptit, Polime & Phổ IR/MS kèm SceneIR.",
    "runtimeApiCount": 86,
    "typeCount": 116,
    "internalCount": 3
  },
  {
    "id": "fastappliedchemistry",
    "name": "FastAppliedChemistry",
    "packageName": "fastappliedchemistry",
    "version": "2.0.0",
    "description": "Hóa học ứng dụng: An toàn cháy nổ, Phân bón NPK, Chế biến dầu mỏ, Cơ chế phản ứng hữu cơ, Phức chất VB/CFT & Hóa tin học phòng thí nghiệm kèm SceneIR.",
    "runtimeApiCount": 79,
    "typeCount": 107,
    "internalCount": 4
  }
];
