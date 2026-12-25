import path from 'node:path';
import { walk } from '../lib/code.mjs';
import { SHARED_PACKAGES } from '../lib/studios.mjs';

const HEX = /(?<![&\w])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi;
const FUNCTION = /\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(\s*[\d.][^()]*\)/gi;
const TAILWIND = /(?<![\w-])(?:bg|text|border(?:-[trblxy])?|ring|fill|stroke|from|via|to|shadow|divide|outline|decoration|accent|caret|placeholder)-(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}|white|black)(?:\/[\d.]+)?(?![\w-])/g;
/** Tên màu CSS hay gặp; chỉ tính ở thuộc tính nhận màu vì các chữ này còn dùng làm từ thường. */
const NAMED = /^(?:white|black|red|green|blue|yellow|orange|purple|pink|gray|grey|cyan|magenta|navy|teal|gold|silver|crimson|tomato)$/i;
const COLOR_PROPERTY = /(?:^|[a-z])(?:color|Color|fill|stroke|background|Background)$/;
const ROLE_KEY = /^(?:bg|background|backgroundColor|surface\w*|panel\w*|card\w*|text\w*|ink\w*|foreground|muted\w*|accent\w*|secondary|highlight|border\w*|grid\w*|paper)$/i;
/** Dòng đầu của tệp do lệnh sinh ra từ nguồn màu. */
const GENERATED = /^\s*\/\*.*không sửa tay/i;
const SOURCES = 'scene-renderer/src/theme/sources/';

/** Mã màu trong một đoạn chữ, đưa về một dạng viết. */
export function colorsIn(text) {
  return [HEX, FUNCTION, TAILWIND].flatMap((pattern) => [...text.matchAll(pattern)]
    // url(#id) và href="#abc" là mã neo, không phải màu.
    .filter((match) => pattern !== HEX || !/(?:url\(|href=["']?)$/.test(text.slice(0, match.index)))
    .map((match) => match[0].toLowerCase().replace(/\s+/g, '')));
}

function colorUses(code, file) {
  const { ts } = code;
  const found = [];
  for (const { text, node } of code.strings(file)) {
    for (const color of colorsIn(text)) found.push({ color, node });
    const holder = ts.isJsxExpression(node.parent) ? node.parent.parent : node.parent;
    const name = (ts.isPropertyAssignment(holder) || ts.isJsxAttribute(holder)) && holder.name.getText();
    if (name && COLOR_PROPERTY.test(name) && NAMED.test(text)) found.push({ color: text.toLowerCase(), node });
  }
  return found;
}

const isGenerated = (code, file) => GENERATED.test(code.text(file).split('\n', 1)[0]);
const stripCss = (text) => text.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
const lineAt = (text, index) => text.slice(0, index).split('\n').length;

export const theme = {
  id: 'theme',
  title: 'Một nguồn màu: không bảng màu chép tay, không mã màu trong component (THM-1, THM-2)',
  run({ code, studios, contracts, report }) {
    const { themeSources, themeIds, swatches } = contracts;
    const declared = [...SHARED_PACKAGES, ...studios.map((studio) => studio.dir)].flatMap((name) => code.declaring(path.join(code.dirOf(name), 'src'), 'THEME_SOURCES'));
    if (declared.length !== 1) report.fail('scene-renderer/src/theme', `THEME_SOURCES phải được khai đúng một nơi, đang có ${declared.length}: ${declared.map(code.rel).join(', ')}`);
    if (Object.keys(themeSources).join() !== themeIds.join()) report.fail(SOURCES, `nguồn màu có ${Object.keys(themeSources).join(', ')}; chuẩn là ${themeIds.join(', ')}`);
    if (swatches.map((swatch) => swatch.id).join() !== themeIds.join()) report.fail('studio-shell/src/types.ts', `ô chọn theme phải là ${themeIds.join(', ')}, đúng thứ tự`);
    for (const swatch of swatches) {
      const dark = themeSources[swatch.id] && luminance(themeSources[swatch.id].editions.screen.colors.background) < 0.2;
      if ((swatch.tone === 'Dark') !== dark) report.fail('studio-shell/src/types.ts', `ô chọn ${swatch.id} ghi ${swatch.tone} nhưng nền bản màn hình là ${dark ? 'tối' : 'sáng'}`);
    }

    const identities = themeIds.flatMap((id) => Object.entries(themeSources[id].editions).map(([edition, { colors }]) => ({
      id,
      edition,
      colors: new Set(['background', 'surface', 'surfaceElevated', 'textPrimary', 'textSecondary', 'accent'].map((role) => colors[role].toLowerCase()).filter((color) => color !== '#ffffff')),
    })));
    for (const label of ['tệp CSS', 'danh sách theme']) report.measure(label, 0);
    const known = new Set(colorsIn(JSON.stringify(themeSources)));
    const inspect = (file, colors, locate) => {
      const name = code.rel(file);
      // Tệp sinh từ nguồn không phải bản chép tay; nhưng màu nào không có trong nguồn thì vẫn là màu viết cứng.
      if (isGenerated(code, file)) {
        for (const item of colors) if (!known.has(item.color)) report.count('hard-coded-colors', name, item.color, locate(item));
        return;
      }
      const used = new Set(colors.map((item) => item.color));
      for (const { id, edition, colors: own } of identities) if ([...own].filter((color) => used.has(color)).length >= 3) report.count('palettes', name, `chép bảng màu ${id} bản ${edition === 'screen' ? 'màn hình' : 'giấy'}`);
      for (const item of colors) report.count('hard-coded-colors', name, item.color, locate(item));
    };

    for (const name of ['scene-renderer', 'domain-visuals', 'studio-shell', ...studios.map((studio) => studio.dir)]) {
      const src = path.join(code.dirOf(name), 'src');
      const files = walk(src).filter((file) => !code.rel(file).includes(SOURCES));
      report.measure(`tệp mã ở ${name}`, files.length);
      for (const file of files) {
        inspect(file, colorUses(code, file), ({ node }) => code.line(node));
        if (!isGenerated(code, file)) paletteObjects(code, file, report);
        themeLists(code, file, themeIds, report);
      }
      // CSS của khung app là nơi khai màu sáng và tối của khung, không phải màu của theme nội dung.
      if (name === 'studio-shell') continue;
      for (const file of walk(src, /\.css$/)) {
        const css = stripCss(code.text(file));
        report.measure('tệp CSS');
        inspect(file, colorsIn(css).map((color) => ({ color })), () => undefined);
        for (const match of css.matchAll(/\[data-style=["']?([\w-]+)["']?\]/g)) if (!themeIds.includes(match[1])) report.fail(`${code.rel(file)}:${lineAt(css, match.index)}`, `theme lạ "${match[1]}"; chỉ có ${themeIds.join(', ')}`);
      }
    }
  },
};

/** Đối tượng có từ ba vai trò màu viết cứng trở lên là một bảng màu, dù màu đã lệch khỏi bản gốc. */
function paletteObjects(code, file, report) {
  const { ts } = code;
  code.visit(file, (node) => {
    if (!ts.isObjectLiteralExpression(node)) return;
    const roles = node.properties.filter((item) => ts.isPropertyAssignment(item) && ROLE_KEY.test(item.name.getText().replace(/['"]/g, '')) && ts.isStringLiteralLike(item.initializer) && /^(?:#|rgba?\(|hsla?\(|oklch\()/i.test(item.initializer.text));
    if (roles.length >= 3) report.count('palettes', code.rel(file), 'tự khai bảng màu', code.line(node));
  });
}

/** Danh sách theme viết trong mã phải đủ bốn theme chuẩn; thiếu thì một màn hình sẽ thiếu theme. Thứ tự không xét. */
function themeLists(code, file, themeIds, report) {
  const { ts } = code;
  code.visit(file, (node) => {
    if (!ts.isArrayLiteralExpression(node) || !node.elements.every(ts.isStringLiteralLike)) return;
    const listed = node.elements.map((item) => item.text);
    if (listed.filter((id) => themeIds.includes(id)).length < 2) return;
    report.measure('danh sách theme');
    for (const id of themeIds) if (!listed.includes(id)) report.count('theme-lists', code.rel(file), `thiếu ${id}`, code.line(node));
    for (const id of listed) if (!themeIds.includes(id)) report.count('theme-lists', code.rel(file), `lạ ${id}`, code.line(node));
  });
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255).map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
