import { app } from '../checks/app.mjs';
import { layouts, primitives, templates } from '../checks/contract-props.mjs';
import { domains } from '../checks/domains.mjs';
import { frames } from '../checks/frames.mjs';
import { imports } from '../checks/imports.mjs';
import { shell } from '../checks/shell.mjs';
import { packages, structure } from '../checks/structure.mjs';
import { theme } from '../checks/theme.mjs';
import { Code } from './code.mjs';
import { loadContracts, loadStudioData } from './contracts.mjs';
import { STUDIOS } from './studios.mjs';

export const CHECKS = [structure, packages, imports, domains, templates, primitives, layouts, theme, frames, shell, app];

/** Luật có danh sách lỗi còn mở: tên tệp trong exceptions/ → nghĩa và cách sửa. */
export const RULES = {
  'reverse-imports': ['imports', 'import ngược ngăn', 'chuyển phần dùng chung xuống ngăn thấp hơn'],
  'cross-subject': ['imports', 'import chéo môn', 'chuyển phần dùng chung sang domains/shared hoặc core'],
  'import-cycles': ['imports', 'chu trình import', 'tách phần hai tệp cùng cần ra tệp thứ ba'],
  'template-props': ['templates', 'TPL-1, thuộc tính template khác từ điển', 'theo TEMPLATE_DATA_FIELDS và TEMPLATE_BASE_PROP_NAMES trong domain-visuals/contracts'],
  'stem-figures': ['templates', 'template Chuyên ngành tự vẽ hình', 'dùng component bọc 48 hình ở src/lib/domains'],
  'primitive-contract': ['primitives', 'PRI-1, khối lõi khác hợp đồng', 'theo CORE_PRIMITIVES trong domain-visuals/contracts'],
  'layout-regions': ['layouts', 'LAY-1, vùng layout khác hợp đồng', 'theo LAYOUT_GROUPS trong domain-visuals/contracts'],
  palettes: ['theme', 'THM-1, bảng màu chép tay', 'đọc resolveTheme() từ @webdocs/scene-renderer/theme'],
  'theme-lists': ['theme', 'danh sách theme khác bốn theme chuẩn', 'dùng CANONICAL_THEME_IDS từ @webdocs/scene-renderer'],
  'hard-coded-colors': ['theme', 'THM-2, mã màu viết cứng', 'hỏi màu theo vai trò của theme'],
  'small-text': ['frames', 'chữ nhỏ hơn mức tối thiểu', 'dùng bậc cỡ chữ của theme'],
  'hand-written-labels': ['app', 'số đếm hoặc nhãn viết tay', 'đếm từ danh mục, tính nhãn từ kết quả kiểm tra'],
};

class Report {
  measured = {};
  findings = [];
  counts = {};
  places = {};

  measure(label, count = 1) {
    this.measured[label] = (this.measured[label] ?? 0) + count;
  }

  /** Lỗi không được phép tồn tại. */
  fail(where, message) {
    this.findings.push({ where, message });
  }

  /** Lỗi thuộc luật có danh sách còn mở. */
  count(rule, item, what, line) {
    const entries = ((this.counts[rule] ??= {})[item] ??= {});
    entries[what] = (entries[what] ?? 0) + 1;
    if (line) (this.places[`${rule}|${item}|${what}`] ??= []).push(line);
  }
}

/** Chạy các mục kiểm trên cây mã ở `root`. Không đọc danh sách lỗi còn mở và không in gì. */
export async function runChecks(root, only = CHECKS.map((check) => check.id)) {
  const code = new Code(root);
  const contracts = await loadContracts(code);
  const data = new Map();
  const studioData = (studio) => {
    if (!data.has(studio)) data.set(studio, loadStudioData(code, studio));
    return data.get(studio);
  };
  const results = [];
  for (const check of CHECKS.filter((item) => only.includes(item.id))) {
    const report = new Report();
    const started = performance.now();
    try {
      await check.run({ code, studios: STUDIOS, contracts, studioData, report });
      // Luật không có lỗi nào vẫn phải có mặt để so với danh sách.
      for (const [rule, [owner]] of Object.entries(RULES)) if (owner === check.id) report.counts[rule] ??= {};
    } catch (error) {
      report.fail(check.id, `mục kiểm không chạy được: ${error.stack ?? error}`);
    }
    const labels = Object.entries(report.measured);
    if (!labels.length || labels.some(([, count]) => !count)) report.fail(check.id, `đo được 0 mục${labels.filter(([, count]) => !count).map(([label]) => ` (${label})`).join('')}; mục kiểm đã trượt khỏi mã, không được tính là đạt`);
    results.push({ id: check.id, title: check.title, ms: performance.now() - started, ...report });
  }
  return results;
}
