import { LAYOUT_COMPONENTS, LAYOUT_GROUPS, LAYOUT_GROUP_IDS, type LayoutGroupId } from "@webdocs/domain-visuals/contracts";

const DESCRIPTIONS: Record<LayoutGroupId, string> = {
  shell: "Vỏ khung section chuẩn cho các Book*Section.",
  split: "Hai vùng cạnh nhau (primary, secondary) theo tỷ lệ; hẹp thì xếp dọc.",
  grid: "Lưới thẻ đa ô cho bảng tóm tắt, công thức hoặc so sánh song song.",
  comparison: "Đối chiếu 2–3 phương án hoặc trường hợp song song trên cùng hàng.",
  focus: "Khung trọng tâm kèm ghi chú lề (marginalia) cho định lý quan trọng.",
};

/** Đúng 5 nhóm, tên và thứ tự lấy từ hợp đồng chung. */
export const LAYOUT_CATALOG = LAYOUT_GROUP_IDS.map((group) => ({
  group,
  id: LAYOUT_COMPONENTS.book[group],
  titleVi: LAYOUT_GROUPS[group].labelVi,
  desc: DESCRIPTIONS[group],
}));
