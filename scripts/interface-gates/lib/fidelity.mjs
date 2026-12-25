// Hình vẽ có đúng dữ liệu đưa vào không. Đây không phải phép kiểm khoa học (DOM-2):
// nó chỉ khẳng định dấu, số trên hình trùng dữ liệu mẫu trong danh mục.
// Thêm một hình: thêm một hàm (root đã hiện, dữ liệu) → mô tả lỗi hoặc null.

const SIGNS = ['+', '−', '0', '||'];
const normalize = (sign) => (sign === '-' ? '−' : sign);

/** Các dấu trên hình, xếp theo hàng rồi theo cột. */
async function readSigns(root) {
  const texts = await root.evaluate((node) => window.__gates.texts(node));
  const height = await root.evaluate((node) => node.getBoundingClientRect().height);
  const rows = [];
  for (const cell of texts.map(({ text, x, y }) => ({ sign: normalize(text), x, y })).filter(({ sign }) => SIGNS.includes(sign)).sort((a, b) => a.y - b.y)) {
    const row = rows.at(-1);
    if (row && cell.y - row[0].y < height * 0.03) row.push(cell);
    else rows.push([cell]);
  }
  return rows.map((row) => row.sort((a, b) => a.x - b.x).map(({ sign }) => sign));
}

export const FIDELITY = {
  async SignTableView(root, { rows }) {
    const drawn = await readSigns(root);
    const wanted = rows.map((row) => row.signs.map(normalize));
    return JSON.stringify(drawn) === JSON.stringify(wanted) ? null : `dữ liệu ${wanted.map((r) => r.join(' ')).join(' / ')} nhưng hình vẽ ${drawn.map((r) => r.join(' ')).join(' / ')}`;
  },
  async VariationTableView(root, { derivativeSigns }) {
    const [drawn = []] = (await readSigns(root)).filter((row) => row.length > 1);
    const wanted = derivativeSigns.map(normalize);
    return JSON.stringify(drawn) === JSON.stringify(wanted) ? null : `dữ liệu ${wanted.join(' ')} nhưng hình vẽ ${drawn.join(' ')}`;
  },
};
