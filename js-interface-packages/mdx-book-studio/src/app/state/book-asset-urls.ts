import type { AssetUrl, MediaUrl, SimulationUrl } from "../../lib/core/links/links";

/** Địa chỉ ảnh, âm thanh và mô phỏng của một cuốn. `bookPath` là tên thư mục sách đã mã hóa cho URL. */
export function createBookAssetUrls(bookPath: string): {
  assetUrl: AssetUrl;
  mediaUrl: MediaUrl;
  simulationUrl: SimulationUrl;
} {
  const assetUrl = (asset: { lessonId: string | null; file: string }) =>
    `/api/asset?book=${bookPath}&lesson=${encodeURIComponent(asset.lessonId ?? "")}&file=${encodeURIComponent(asset.file)}`;
  const mediaUrl = (media: { lessonId: string; file: string }) =>
    `/api/media?book=${bookPath}&lesson=${encodeURIComponent(media.lessonId)}&file=${encodeURIComponent(media.file)}`;
  const simulationUrl = (sim: { lessonId: string; file: string }) =>
    `/api/simulation?book=${bookPath}&lesson=${encodeURIComponent(sim.lessonId)}&file=${encodeURIComponent(sim.file)}`;
  return { assetUrl, mediaUrl, simulationUrl };
}
