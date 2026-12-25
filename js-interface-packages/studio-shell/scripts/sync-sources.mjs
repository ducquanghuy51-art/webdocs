/**
 * Chép tên hiển thị và bảng màu từ nguồn duy nhất vào src/generated/.
 *
 * studio-shell cố ý không phụ thuộc hai gói nguồn: khung chỉ cần vài hằng số, còn
 * `domain-visuals` kéo theo KaTeX và 48 hình. Tệp sinh ra được commit; test
 * `generated-sources` so lại với nguồn nên hai bên không thể lệch mà không ai biết.
 *
 * Chạy: npm run sync
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  DOMAIN_SUBJECTS,
  PRIMITIVE_GROUPS,
  STUDIO_NAV_ITEMS,
  STUDIOS,
  TEMPLATE_GROUPS,
  listTemplatesInGroup,
} from '../../domain-visuals/src/contracts/display-catalog.ts';
import { LAYOUT_GROUPS, LAYOUT_GROUP_IDS } from '../../domain-visuals/src/contracts/layouts.ts';
import { THEME_SOURCES, CANONICAL_THEME_IDS } from '../../scene-renderer/src/theme/index.ts';

const OUT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/generated');
const NOTE = 'Sinh bởi scripts/sync-sources.mjs. Không sửa tay; sửa ở nguồn rồi chạy `npm run sync`.';

const literal = (value) =>
  JSON.stringify(value, null, 2)
    .replace(/^(\s*)"([A-Za-z_]\w*)":/gm, '$1$2:')
    .replace(/'/g, "\\'")
    .replace(/"((?:[^"\\]|\\.)*)"/g, (_, text) => `'${text.replace(/\\"/g, '"')}'`);

/** Khung lấy theme Modern: xám trung tính, chữ gọn. Bản giấy cho nền sáng, bản màn hình cho nền tối. */
const CHROME = THEME_SOURCES.modern;

function chromeVars({ mode, colors }) {
  const light = mode === 'light';
  return {
    'color-scheme': mode,
    '--ws-bg-app': light ? colors.surface : colors.background,
    '--ws-bg-surface': light ? colors.background : colors.surface,
    '--ws-bg-muted': colors.surfaceElevated,
    '--ws-bg-code': colors.codeBackground,
    '--ws-border': colors.border,
    '--ws-border-subtle': colors.borderSubtle,
    '--ws-border-strong': colors.borderStrong,
    '--ws-ink': colors.textPrimary,
    '--ws-ink-2': colors.tones.neutral.ink,
    '--ws-ink-3': colors.textSecondary,
    '--ws-accent': colors.textPrimary,
    '--ws-accent-ink': colors.background,
    '--ws-brand': colors.accent,
    '--ws-brand-soft': colors.accentSoft,
    '--ws-scrim': colors.scrim,
    '--ws-ok-ink': colors.tones.success.ink,
    '--ws-ok-soft': colors.tones.success.soft,
    '--ws-ok-border': colors.tones.success.border,
    '--ws-danger-ink': colors.tones.danger.ink,
    '--ws-danger-soft': colors.tones.danger.soft,
    '--ws-danger-border': colors.tones.danger.border,
  };
}

const rule = (selector, vars) =>
  `${selector} {\n${Object.entries(vars).map(([name, value]) => `  ${name}: ${value};`).join('\n')}\n}\n`;

function themeCss() {
  const identity = {
    '--ws-font-sans': CHROME.fonts.body,
    '--ws-font-mono': CHROME.fonts.mono,
    '--ws-weight-strong': CHROME.fonts.displayWeight,
    '--ws-tracking-heading': CHROME.letterSpacing.heading,
    '--ws-radius-sm': `${CHROME.radius.sm}px`,
    '--ws-radius-md': `${CHROME.radius.md}px`,
    '--ws-radius-lg': `${CHROME.radius.lg}px`,
  };
  return [
    `/* ${NOTE} */`,
    rule('.ws-shell', { ...chromeVars(CHROME.editions.paper), ...identity }),
    rule('.ws-shell.ws-dark', chromeVars(CHROME.editions.screen)),
  ].join('\n');
}

function catalogTs() {
  const pick = ({ id, labelVi, technicalName }) => ({ id, labelVi, technicalName });
  const templateGroups = TEMPLATE_GROUPS.map((group) => ({
    ...pick(group),
    templates: listTemplatesInGroup(group.id).map(pick),
  }));
  const layouts = LAYOUT_GROUP_IDS.map((id) => ({
    id,
    labelVi: LAYOUT_GROUPS[id].labelVi,
    technicalName: id[0].toUpperCase() + id.slice(1),
  }));
  const studios = { remotion: STUDIOS.video, slidekit: STUDIOS.slide, mdxbook: STUDIOS.book };
  return `/** ${NOTE} */
export const STUDIO_NAMES = ${literal(studios)} as const;

export const NAV_CATALOG = ${literal(STUDIO_NAV_ITEMS.map(pick))} as const;

export const TEMPLATE_CATALOG = ${literal(templateGroups)} as const;

export const DOMAIN_SUBJECT_CATALOG = ${literal(DOMAIN_SUBJECTS.map(pick))} as const;

export const PRIMITIVE_GROUP_CATALOG = ${literal(PRIMITIVE_GROUPS.map(pick))} as const;

export const LAYOUT_GROUP_CATALOG = ${literal(layouts)} as const;
`;
}

function swatchesTs() {
  const swatches = CANONICAL_THEME_IDS.map((id) => {
    const { labelVi, texture, editions } = THEME_SOURCES[id];
    const { mode, colors } = editions.screen;
    return {
      id,
      label: labelVi,
      tone: mode === 'dark' ? 'Dark' : 'Light',
      swatchHex: colors.accent,
      backgroundHex: colors.background,
      cardHex: colors.surfaceElevated,
      inkHex: colors.textPrimary,
      texture,
    };
  });
  return `/** ${NOTE} */
export const THEME_SWATCHES = ${literal(swatches)} as const;
`;
}

/** Nội dung các tệp sinh ra, theo tên tệp. */
export function buildGeneratedSources() {
  return {
    'catalog.ts': catalogTs(),
    'theme-swatches.ts': swatchesTs(),
    'shell-theme.css': themeCss(),
  };
}

export { OUT_DIR };

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  mkdirSync(OUT_DIR, { recursive: true });
  for (const [name, content] of Object.entries(buildGeneratedSources())) {
    writeFileSync(path.join(OUT_DIR, name), content);
    console.log(`Đã ghi src/generated/${name}`);
  }
}
