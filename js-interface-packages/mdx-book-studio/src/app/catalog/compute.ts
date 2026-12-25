import { COMPUTE_VISUAL_CONTRACT } from "@webdocs/domain-visuals/schemas";

export const COMPUTE_CATALOG = [
  { id: "FastSceneView", titleVi: "FastSceneView (js-compute)", desc: `Render trực tiếp SceneIR từ 12 gói js-compute (Hợp đồng v${COMPUTE_VISUAL_CONTRACT.version}).` },
  { id: "FastTableView", titleVi: "FastTableView (faststats)", desc: "Render bảng số liệu từ faststats / js-compute theo chuẩn typography sách." },
];
