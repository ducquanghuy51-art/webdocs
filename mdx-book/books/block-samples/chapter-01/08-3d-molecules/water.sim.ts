// Phân tử nước 3D xoay được, vẽ bằng 3Dmol.js. Kéo chuột để xoay, cuộn để phóng to.
// Dữ liệu nguyên tử viết thẳng trong file (water-data.ts), không tải gì từ ngoài.
import * as $3Dmol from "3dmol";
import { WATER_XYZ } from "./water-data.ts";

export default function mount(root: HTMLElement) {
  root.style.cssText = "position:relative;width:100%;height:100%;";
  const viewer = $3Dmol.createViewer(root, { backgroundColor: "white" });
  viewer.addModel(WATER_XYZ, "xyz");
  viewer.setStyle({}, { stick: { radius: 0.12 }, sphere: { scale: 0.3 } });
  viewer.zoomTo();
  viewer.zoom(1.8);
  viewer.render();
}
