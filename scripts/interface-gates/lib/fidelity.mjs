// Hình vẽ có đúng dữ liệu đưa vào không. Đây không phải phép kiểm khoa học (DOM-2):
// nó chỉ khẳng định dấu, số trên hình trùng dữ liệu mẫu trong danh mục.
// Thêm một hình: thêm một hàm (root đã hiện, dữ liệu) → mô tả lỗi hoặc null.

const show = (rows) => rows.map((row) => row.join(' ')).join(' / ');

/** Các dấu trên hình (phần "sign" và "point-sign" của hồ sơ hình), xếp theo hàng rồi theo cột. */
async function drawnSigns(root) {
  const texts = await root.evaluate((node) => window.__gates.texts(node));
  const height = await root.evaluate((node) => node.getBoundingClientRect().height);
  const rows = [];
  for (const cell of texts.filter(({ part }) => part === 'sign' || part === 'point-sign').sort((a, b) => a.y - b.y)) {
    const row = rows.at(-1);
    if (row && cell.y - row[0].y < height * 0.03) row.push(cell);
    else rows.push([cell]);
  }
  return rows.map((row) => row.sort((a, b) => a.x - b.x).map(({ text }) => (text === '-' ? '−' : text)));
}

/** Dấu phải hiện thành chữ: dấu của từng khoảng và số 0 ở mốc. Mốc khác 0 và "||" vẽ bằng vạch. */
const writtenSigns = (signs) => signs.filter((sign, index) => sign === '0' || (index % 2 === 0 && sign !== '||')).map((sign) => (sign === '-' ? '−' : sign));

async function compareSigns(root, wanted) {
  const drawn = await drawnSigns(root);
  return show(drawn) === show(wanted) ? null : `dữ liệu ${show(wanted)} nhưng hình vẽ ${show(drawn)}`;
}

export const FIDELITY = {
  SignTableView: (root, { rows }) => compareSigns(root, rows.map((row) => writtenSigns(row.signs))),
  VariationTableView: (root, { derivativeSigns }) => compareSigns(root, [writtenSigns(derivativeSigns)]),
};
