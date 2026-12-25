// Kiểm SVG do file hình trả về, vì SVG này được chèn thẳng vào trang. Chỉ nhận đúng
// những gì có trong danh sách; thứ khác làm build dừng, không âm thầm cắt bỏ.
import { COLOR_VARIABLES } from "../theme/figure-palette.ts";

export interface CheckedSvg {
  /** SVG đã đổi màu đánh dấu thành biến màu của theme. */
  svg: string;
  /** Bề rộng khai trong viewBox, theo đơn vị của hình. */
  width: number;
}

const ELEMENTS = new Set([
  "svg", "title", "desc", "defs", "clipPath", "g", "line", "polyline", "polygon", "path",
  "rect", "circle", "ellipse", "text", "tspan", "marker",
]);

/** Thẻ chỉ chứa chữ. Nếu cho chứa thẻ, trình duyệt sẽ đọc phần trong như HTML. */
const TEXT_ONLY = new Set(["title", "desc"]);

const ATTRIBUTES = new Set([
  "xmlns", "viewBox", "preserveAspectRatio", "width", "height", "role", "aria-label",
  "aria-labelledby", "aria-hidden", "id", "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r",
  "rx", "ry", "dx", "dy", "points", "d", "transform", "clip-path", "clipPathUnits",
  "fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit",
  "stroke-dasharray", "stroke-dashoffset", "stroke-opacity", "fill-opacity", "fill-rule",
  "clip-rule", "opacity", "font-family", "font-size", "font-style", "font-weight",
  "text-anchor", "dominant-baseline", "vector-effect", "marker-start", "marker-mid",
  "marker-end", "markerWidth", "markerHeight", "markerUnits", "refX", "refY", "orient",
]);

const COLOR_ATTRIBUTES = new Set(["fill", "stroke"]);
const TAG = /^<(\/?)([A-Za-z][\w:-]*)((?:\s+[A-Za-z_:][-\w:.]*="[^"<]*")*)\s*(\/?)>/;
const ATTRIBUTE = /\s+([A-Za-z_:][-\w:.]*)="([^"<]*)"/g;
const BAD_ENTITY = /&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/;

export interface CheckSvgOptions {
  /** Cho phép mã màu hex/rgb do fastcalc/fastgeo/fastgraph/faststats sinh ra thay vì chỉ bảng màu đánh dấu. */
  allowDirectColors?: boolean;
}

const DIRECT_COLOR = /^(?:#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})|rgba?\([^)]+\)|transparent)$/i;

function colorValue(element: string, name: string, value: string, allowDirectColors = false): string {
  if (value === "none" || value === "currentColor") return value;
  const variable = COLOR_VARIABLES.get(value.toLowerCase());
  if (variable) return variable;
  if (allowDirectColors && DIRECT_COLOR.test(value.trim())) return value.trim();
  throw new Error(
    `<${element}> có ${name}="${value}" không thuộc bảng màu. Chỉ dùng màu trong colors, none hoặc ` +
      `currentColor. Chấm rỗng: tô bằng colors.background.`,
  );
}

export function checkSvg(source: string, idPrefix: string, options: CheckSvgOptions = {}): CheckedSvg {
  const svg = source.trim();
  const open: string[] = [];
  let output = "";
  let width = 0;
  let rootSeen = false;
  let rest = svg;

  while (rest) {
    if (!rest.startsWith("<")) {
      const end = rest.indexOf("<");
      const text = end < 0 ? rest : rest.slice(0, end);
      if (!open.length && text.trim()) throw new Error("Có chữ nằm ngoài thẻ <svg>.");
      if (BAD_ENTITY.test(text)) throw new Error("Chữ trong hình có ký hiệu & viết sai.");
      output += text;
      rest = rest.slice(text.length);
      continue;
    }
    const match = TAG.exec(rest);
    if (!match) {
      throw new Error(`SVG có phần không đọc được hoặc không được phép: ${rest.slice(0, 40)}`);
    }
    const [whole, closing, element, attributeText, selfClosing] = match as unknown as string[];
    rest = rest.slice(whole!.length);
    const name = element!;
    if (!ELEMENTS.has(name)) throw new Error(`Không được dùng thẻ <${name}> trong hình.`);

    if (closing) {
      if (attributeText || selfClosing || open.pop() !== name) {
        throw new Error(`Thẻ đóng </${name}> không khớp.`);
      }
      output += `</${name}>`;
      continue;
    }
    const parent = open.at(-1);
    if (!parent) {
      if (rootSeen || name !== "svg") throw new Error("Hình phải là đúng một thẻ <svg>.");
      rootSeen = true;
    } else if (name === "svg") {
      throw new Error("Không đặt <svg> bên trong hình.");
    } else if (TEXT_ONLY.has(parent)) {
      throw new Error(`<${parent}> chỉ được chứa chữ.`);
    }

    const seen = new Set<string>();
    const styles: string[] = [];
    let kept = "";
    for (const [, attribute, raw] of attributeText!.matchAll(ATTRIBUTE)) {
      const key = attribute!;
      const value = raw!;
      const isAllowedFastDataAttr = options.allowDirectColors && /^data-[a-z0-9-]+$/.test(key);
      if (!ATTRIBUTES.has(key) && !isAllowedFastDataAttr) {
        throw new Error(`<${name}> có thuộc tính không được phép: ${key}.`);
      }
      if (seen.has(key)) throw new Error(`<${name}> lặp thuộc tính ${key}.`);
      seen.add(key);
      const rawValue =
        options.allowDirectColors && key === "font-family"
          ? value.replace(/&#(?:39|x27);/gi, "'")
          : value;
      if (
        BAD_ENTITY.test(rawValue) ||
        (rawValue.includes("\\") && !(options.allowDirectColors && key === "data-latex")) ||
        rawValue.includes("&#")
      ) {
        throw new Error(`<${name}>: giá trị của ${key} có ký tự không được phép.`);
      }
      let normalizedValue = value;
      if (/url\s*\(/i.test(value)) {
        const target = /^url\(#([\w-]+)\)$/.exec(value)?.[1];
        if (!target || COLOR_ATTRIBUTES.has(key)) {
          throw new Error(`<${name}>: ${key} chỉ được trỏ tới mã bên trong hình, bắt đầu bằng idPrefix.`);
        }
        if (!target.startsWith(`${idPrefix}-`)) {
          if (!options.allowDirectColors) {
            throw new Error(`<${name}>: ${key} chỉ được trỏ tới mã bên trong hình, bắt đầu bằng idPrefix.`);
          }
          normalizedValue = `url(#${idPrefix}-${target})`;
        }
      }
      if (key === "xmlns" && value !== "http://www.w3.org/2000/svg") {
        throw new Error("xmlns của hình không đúng.");
      }
      if (key === "id" || key === "aria-labelledby") {
        const ids = value.split(/\s+/);
        if (!ids.every((id) => id.startsWith(`${idPrefix}-`))) {
          if (!options.allowDirectColors) {
            throw new Error(`Mã "${value}" trong hình phải bắt đầu bằng idPrefix.`);
          }
          normalizedValue = ids.map((id) => (id.startsWith(`${idPrefix}-`) ? id : `${idPrefix}-${id}`)).join(" ");
        }
      }
      if (COLOR_ATTRIBUTES.has(key)) {
        // Đặt qua style: trình duyệt chắc chắn hiểu var() ở đây.
        styles.push(`${key}:${colorValue(name, key, normalizedValue, options.allowDirectColors)}`);
      } else {
        kept += ` ${key}="${normalizedValue}"`;
      }
    }
    if (!parent) {
      const box = /\sviewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+[\d.]+\s*"/.exec(attributeText!);
      width = Number(box?.[1] ?? 0);
      if (!(width > 0)) throw new Error("Thẻ <svg> phải có viewBox với bề rộng lớn hơn 0.");
    }
    const style = styles.length ? ` style="${styles.join(";")}"` : "";
    output += `<${name}${kept}${style}${selfClosing ? "/" : ""}>`;
    if (!selfClosing) open.push(name);
  }

  if (!rootSeen) throw new Error("File hình không trả về SVG.");
  if (open.length) throw new Error(`Thiếu thẻ đóng </${open.at(-1)}> trong hình.`);
  return { svg: output, width };
}
