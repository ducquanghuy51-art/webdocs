import path from 'node:path';
import { walk } from '../lib/code.mjs';
import { MIN_LABEL_PX } from '../lib/studios.mjs';

const RANDOM = new Set(['Math.random', 'Date.now', 'performance.now', 'crypto.randomUUID', 'crypto.getRandomValues']);

export const frames = {
  id: 'frames',
  title: 'Khung hình video tất định; chữ viết cứng không dưới cỡ nhỏ nhất (guide-008, mục 4.4 và 6.4)',
  run({ code, studios, report }) {
    const { ts } = code;
    for (const studio of studios) {
      const root = code.dirOf(studio.dir);
      const drawing = studio.medium === 'video' ? [...walk(path.join(root, 'src/lib')), ...walk(path.join(root, 'examples'))] : [];
      if (studio.medium === 'video') report.measure('tệp vẽ khung hình', drawing.length);
      for (const file of drawing) {
        code.visit(file, (node) => {
          const where = () => `${code.rel(file)}:${code.line(node)}`;
          if (ts.isCallExpression(node) && RANDOM.has(node.expression.getText())) report.fail(where(), `${node.expression.getText()}() làm mỗi lần xuất video ra một ảnh khác; dùng random(seed) của Remotion hoặc số khung hình`);
          if (ts.isNewExpression(node) && node.expression.getText() === 'Date' && !node.arguments?.length) report.fail(where(), 'new Date() lấy giờ của máy; truyền ngày vào bằng props');
        });
      }
      fontSizes(code, path.join(root, 'src/lib'), MIN_LABEL_PX[studio.medium], studio.dir, report);
    }
    // Hình dùng chung được co giãn theo studio, nên chỉ chặn cỡ nhỏ hơn mức thấp nhất trong ba.
    fontSizes(code, path.join(code.dirOf('domain-visuals'), 'src'), Math.min(...Object.values(MIN_LABEL_PX)), 'domain-visuals', report);
  },
};

function fontSizes(code, dir, least, label, report) {
  const { ts } = code;
  const files = walk(dir);
  report.measure(`tệp xét cỡ chữ ở ${label}`, files.length);
  for (const file of files) {
    const found = (size, node) => size < least && report.count('small-text', code.rel(file), `${size}px, ít nhất ${least}px`, code.line(node));
    code.visit(file, (node) => {
      if ((ts.isPropertyAssignment(node) || ts.isJsxAttribute(node)) && node.name.getText().replace(/['"]/g, '') === 'fontSize' && node.initializer) {
        const value = ts.isJsxExpression(node.initializer) ? node.initializer.expression : node.initializer;
        // Xét cả hai nhánh của biểu thức điều kiện.
        for (const branch of value && ts.isConditionalExpression(value) ? [value.whenTrue, value.whenFalse] : [value]) {
          if (branch && ts.isNumericLiteral(branch)) found(Number(branch.text), branch);
          else if (branch && ts.isStringLiteralLike(branch) && /^[\d.]+(?:px)?$/.test(branch.text)) found(parseFloat(branch.text), branch);
        }
      }
    });
    for (const { text, node } of code.strings(file)) for (const match of text.matchAll(/(?<![\w-])text-\[([\d.]+)px\]/g)) found(Number(match[1]), node);
  }
}
