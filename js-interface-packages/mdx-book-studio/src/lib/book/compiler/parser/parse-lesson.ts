// Đọc một bài MDX, kiểm thẻ và thuộc tính, tạo cây dữ liệu chưa đánh số.
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { parse as parseYaml } from "yaml";
import { validateDomainVisualData } from "@webdocs/domain-visuals/schemas";

import {
  blockSpec,
  DOMAIN_VISUAL_COMPONENTS,
  DOMAIN_VISUAL_DOMAINS,
  FAST_COMPUTE_ENGINES,
  ID_PATTERN,
  isBlockTag,
  isDomainVisualComponent,
  isDomainVisualDomain,
  isFastComputeEngine,
  PLANNED_TAGS,
  type BlockTag,
  type DomainFigureBlock,
  type DomainVisualComponentName,
  type DomainVisualDomain,
  type FastComputeEngine,
  type FastSceneBlock,
  type Level,
} from "../../../../schema/blocks.ts";
import type { BlockNode, ColumnAlign, ContentBlock, InlineNode } from "../../../../schema/document.ts";
import { CODE_LANGUAGES, isCodeLanguage } from "../../../../schema/languages.ts";
import {
  isVideoId,
  isVideoProvider,
  SIMULATION_HEIGHT,
  VIDEO_PROVIDERS,
  VIDEO_START_MAX,
  type AudioFile,
  type ImageFile,
  type SimulationFile,
  type VideoRef,
} from "../../../../schema/assets.ts";
import type { CheckedSvg } from "../../../compute/runtime/check-svg.ts";
import { CompileError } from "../cli/errors.ts";
import { highlightCode } from "../assets/highlight-code.ts";
import { mdxError } from "../cli/mdx-errors.ts";
import { renderMath } from "../assets/render-math.ts";

// Cây cú pháp do remark trả về; chỉ khai những trường được dùng.
interface SyntaxNode {
  type: string;
  value?: unknown;
  children?: SyntaxNode[];
  name?: string | null;
  attributes?: { type: string; name?: string; value?: unknown }[];
  depth?: number;
  ordered?: boolean | null;
  start?: number | null;
  url?: string;
  /** Tên chú thích, ở nơi dùng và nơi định nghĩa. */
  identifier?: string;
  /** Ô đánh dấu của một mục danh sách; null nếu là mục thường. */
  checked?: boolean | null;
  /** Căn cột của bảng. */
  align?: ColumnAlign[] | null;
  /** Tên ngôn ngữ và phần ghi thêm sau ba dấu huyền. */
  lang?: string | null;
  meta?: string | null;
  position?: { start: { line: number; column: number } };
}

export interface SourcePosition {
  line: number | undefined;
  column: number | undefined;
}

/** Một thứ có `id` trong bài, để kiểm trùng và làm đích dẫn chiếu. */
export interface IdEntry extends SourcePosition {
  id: string;
  block: ContentBlock;
}

/** Một `Ref`, sẽ được điền chữ sau khi đã đánh số cả cuốn. */
export interface RefEntry extends SourcePosition {
  node: Extract<InlineNode, { type: "ref" }>;
}

export interface ParsedLesson {
  id: string;
  title: string;
  blocks: BlockNode[];
  ids: IdEntry[];
  refs: RefEntry[];
  /** Các khối được đánh số, theo thứ tự xuất hiện. */
  numbered: ContentBlock[];
}

function positionOf(node: SyntaxNode): SourcePosition {
  return { line: node.position?.start.line, column: node.position?.start.column };
}

// remark-gfm cần cho chú thích. Nó cũng đọc bảng, gạch ngang chữ và ô đánh dấu;
// những thứ đó chưa được hỗ trợ nên bị báo lỗi bên dưới.
function createProcessor() {
  return unified()
    .use(remarkParse)
    .use(remarkFrontmatter)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkMdx);
}

const isContent = (node: SyntaxNode) => node.type !== "footnoteDefinition";

/** Hình lấy được từ `src`: SVG do file hình vẽ, hoặc ảnh có sẵn. */
export type LoadedFigure = CheckedSvg | { image: ImageFile };

/** Chạy file hình hoặc đọc ảnh mà `src` trỏ tới. Ném Error với lời giải thích nếu hỏng. */
export type FigureLoader = (src: string, idPrefix: string) => LoadedFigure;

/** Đọc và kiểm file mô phỏng mà `src` trỏ tới; trả tên file đã đặt theo mã băm. Ném Error nếu hỏng. */
export type SimulationLoader = (src: string) => { file: string };

/** Đọc và kiểm file âm thanh mà `src` trỏ tới; trả tên file (`<mã băm>.<đuôi>`). Ném Error nếu hỏng. */
export type AudioLoader = (src: string) => { file: string };

/** Chạy file hình hoặc preset từ js-compute-packages để tạo FastSceneBlock. */
export type FastFigureLoader = (request: {
  engine: FastComputeEngine;
  src?: string;
  preset?: string;
  idPrefix: string;
  alt: string;
  caption?: string;
  interactive?: boolean;
}) => FastSceneBlock;

const noFastFigure: FastFigureLoader = () => {
  throw new Error("Trang này chưa hỗ trợ <FastFigure>.");
};

/** Chạy file tính toán *.fig.ts ở build-time để tạo dữ liệu cho <DomainFigure>. */
export type DomainFigureLoader = (request: {
  engine: FastComputeEngine;
  src: string;
  domain: DomainVisualDomain;
  component: DomainVisualComponentName;
}) => Record<string, unknown>;

const noDomainFigure: DomainFigureLoader = () => {
  throw new Error("Trang này chưa hỗ trợ <DomainFigure> dùng engine/src.");
};

const noAudio: AudioLoader = () => {
  throw new Error("Trang phụ chưa nhận âm thanh.");
};

const noSimulation: SimulationLoader = () => {
  throw new Error("Trang phụ chưa nhận mô phỏng.");
};

export function parseLesson(
  source: string,
  file: string,
  levels: readonly Level[],
  loadFigure: FigureLoader,
  /** `page`: trang phụ đầu hoặc cuối sách. */
  kind: "lesson" | "page" = "lesson",
  loadSimulation: SimulationLoader = noSimulation,
  loadAudio: AudioLoader = noAudio,
  loadFastFigure: FastFigureLoader = noFastFigure,
  loadDomainFigure: DomainFigureLoader = noDomainFigure,
): ParsedLesson {
  let figureCount = 0;
  const ids: IdEntry[] = [];
  const refs: RefEntry[] = [];
  const numbered: ContentBlock[] = [];

  const fail = (node: SyntaxNode | undefined, message: string): never => {
    const position = node ? positionOf(node) : { line: 1, column: 1 };
    throw new CompileError(file, message, position.line, position.column);
  };

  let tree: SyntaxNode;
  try {
    tree = createProcessor().parse(source) as unknown as SyntaxNode;
  } catch (error) {
    throw mdxError(file, error);
  }

  const topNodes = tree.children ?? [];
  const front = topNodes[0];
  if (front?.type !== "yaml") {
    fail(front, "Thiếu phần đầu bài (--- id, title ---) ở đầu file.");
  }
  const meta = readFrontMatter(String(front?.value ?? ""), file);

  // Phần định nghĩa chú thích được phép đặt ở bất kỳ đâu trong bài, nên gom trước.
  const definitions = new Map<string, SyntaxNode>();
  const usedNotes = new Set<string>();
  let noteCount = 0;
  let insideNote = false;
  (function collect(node: SyntaxNode) {
    if (node.type === "footnoteDefinition") {
      const name = node.identifier ?? "";
      if (definitions.has(name)) fail(node, `Chú thích [^${name}] được định nghĩa hai lần.`);
      definitions.set(name, node);
    }
    node.children?.forEach(collect);
  })(tree);

  function footnote(node: SyntaxNode): InlineNode {
    const name = node.identifier ?? "";
    const definition = definitions.get(name);
    if (insideNote) fail(node, "Không đặt chú thích bên trong chú thích.");
    if (!definition) return fail(node, `Chú thích [^${name}] không có phần định nghĩa.`);
    if (usedNotes.has(name)) fail(node, `Chú thích [^${name}] được dùng hai lần; mỗi chú thích dùng một lần.`);
    usedNotes.add(name);
    noteCount += 1;
    const number = noteCount;
    insideNote = true;
    const paragraphs = (definition.children ?? []).map((child) => {
      if (child.type !== "paragraph") {
        fail(child, "Chú thích chỉ gồm đoạn văn (được có công thức và <Ref />).");
      }
      return inlineList(child.children);
    });
    insideNote = false;
    if (paragraphs.length === 0) fail(definition, `Chú thích [^${name}] không có nội dung.`);
    return { type: "note", number, paragraphs };
  }

  function attributesOf(
    node: SyntaxNode,
    allowed: readonly string[],
    required: readonly string[],
    booleanAttributes: readonly string[] = [],
  ) {
    const result = new Map<string, string>();
    for (const attribute of node.attributes ?? []) {
      const name = attribute.name;
      if (attribute.type !== "mdxJsxAttribute" || !name) {
        fail(node, `<${node.name}>: không dùng biểu thức {...} trong thẻ.`);
        continue;
      }
      if (!allowed.includes(name)) fail(node, `<${node.name}> không có thuộc tính "${name}".`);
      if (attribute.value === null && booleanAttributes.includes(name)) {
        if (result.has(name)) fail(node, `<${node.name}>: thuộc tính "${name}" bị lặp.`);
        result.set(name, "true");
        continue;
      }
      if (typeof attribute.value !== "string") {
        fail(node, `<${node.name}>: thuộc tính "${name}" phải là chuỗi trong dấu nháy kép.`);
      }
      if (result.has(name)) fail(node, `<${node.name}>: thuộc tính "${name}" bị lặp.`);
      result.set(name, attribute.value as string);
    }
    for (const name of required) {
      if (!result.get(name)) fail(node, `<${node.name}> thiếu thuộc tính bắt buộc "${name}".`);
    }
    return result;
  }

  function mathHtml(node: SyntaxNode, tex: string, display: boolean): string {
    try {
      return renderMath(tex, display);
    } catch (error) {
      return fail(node, `Công thức sai: ${(error as Error).message}`);
    }
  }

  function inlineList(nodes: SyntaxNode[] | undefined): InlineNode[] {
    return (nodes ?? []).map(inline);
  }

  function reference(node: SyntaxNode): InlineNode {
    const attributes = attributesOf(node, ["to"], ["to"]);
    if (node.children?.length) fail(node, "<Ref /> không có nội dung bên trong.");
    const entry: Extract<InlineNode, { type: "ref" }> = {
      type: "ref",
      target: attributes.get("to") as string,
      targetLesson: "",
      text: "",
    };
    refs.push({ node: entry, ...positionOf(node) });
    return entry;
  }

  function inline(node: SyntaxNode): InlineNode {
    switch (node.type) {
      case "text": {
        const value = String(node.value);
        // Chú thích thiếu phần định nghĩa bị đọc thành chữ thường.
        const missing = /\[\^[^\]]+\]/.exec(value)?.[0];
        if (missing) fail(node, `Chú thích ${missing} không có phần định nghĩa.`);
        return { type: "text", value };
      }
      case "footnoteReference":
        return footnote(node);
      case "delete":
        return fail(node, "Gạch ngang chữ (~~chữ~~) chưa được hỗ trợ.");
      case "emphasis":
        return { type: "emphasis", children: inlineList(node.children) };
      case "strong":
        return { type: "strong", children: inlineList(node.children) };
      case "inlineCode":
        return { type: "inlineCode", value: String(node.value) };
      case "inlineMath": {
        const tex = String(node.value);
        return { type: "inlineMath", tex, html: mathHtml(node, tex, false) };
      }
      case "link": {
        const url = node.url ?? "";
        if (!/^https?:\/\//.test(url)) fail(node, "Liên kết phải bắt đầu bằng http:// hoặc https://.");
        return { type: "link", url, children: inlineList(node.children) };
      }
      case "break":
        return { type: "break" };
      case "mdxJsxTextElement":
        if (node.name === "Ref") return reference(node);
        if (node.name && isBlockTag(node.name)) {
          return fail(node, `Thẻ <${node.name}> phải đứng riêng một dòng, có dòng trống trước nội dung.`);
        }
        return unknownTag(node);
      case "mdxTextExpression":
        return fail(node, "Không dùng biểu thức {...}. Muốn viết dấu { trong chữ thì gõ \\{.");
      default:
        return fail(node, `Cách viết này chưa được hỗ trợ (${node.type}).`);
    }
  }

  function unknownTag(node: SyntaxNode): never {
    const name = node.name ?? "";
    if (PLANNED_TAGS.includes(name)) return fail(node, `Thẻ <${name}> chưa được hỗ trợ ở bước này.`);
    return fail(node, `Thẻ <${name}> không tồn tại.`);
  }

  function title(node: SyntaxNode, value: string): InlineNode[] {
    // Tiêu đề khối là chữ thường, được chứa công thức $...$.
    return value
      .split(/(\$[^$]+\$)/)
      .filter((part) => part !== "")
      .map((part): InlineNode => {
        if (part.length > 2 && part.startsWith("$") && part.endsWith("$")) {
          const tex = part.slice(1, -1);
          return { type: "inlineMath", tex, html: mathHtml(node, tex, false) };
        }
        return { type: "text", value: part };
      });
  }

  function contentBlock(node: SyntaxNode, tag: BlockTag, parent: BlockTag | undefined): ContentBlock {
    const spec = blockSpec(tag);
    if (tag === "Reference" && kind !== "page") {
      fail(node, "<Reference> chỉ được đặt trong trang phụ (front-matter, back-matter).");
    }
    if (kind === "page" && spec.counter && tag !== "Reference") {
      fail(node, `Trang phụ không thuộc chương nào nên không dùng khối được đánh số <${tag}>.`);
    }
    if (spec.onlyInside && parent !== spec.onlyInside) {
      fail(node, `<${tag}> chỉ được đặt bên trong <${spec.onlyInside}>.`);
    }
    if (parent) {
      const outer = blockSpec(parent);
      const ordinary = Boolean(spec.wraps || spec.ordinary) && !outer.wraps && !outer.ordinary;
      if (!ordinary && !outer.allowedChildren.includes(tag)) {
        fail(node, `Không được đặt <${tag}> bên trong <${parent}>.`);
      }
    }

    const attributes = attributesOf(
      node,
      [...spec.requiredAttributes, ...spec.optionalAttributes],
      spec.requiredAttributes,
      tag === "FastFigure" ? ["interactive"] : [],
    );
    const block: ContentBlock = { type: "block", tag, label: spec.label, children: [] };

    const id = attributes.get("id");
    if (id !== undefined) {
      if (!ID_PATTERN.test(id)) {
        fail(node, `id "${id}" sai dạng: dùng chữ thường không dấu, số, gạch ngang; bắt đầu bằng chữ.`);
      }
      block.id = id;
      ids.push({ id, block, ...positionOf(node) });
    }

    const titleValue = attributes.get("title");
    if (titleValue) block.title = title(node, titleValue);

    const levelId = attributes.get("level");
    if (levelId !== undefined) {
      const level = levels.find((item) => item.id === levelId);
      if (!level) {
        fail(node, `level "${levelId}" chưa được khai. Các mức: ${levels.map((l) => l.id).join(", ")}.`);
      }
      block.levelLabel = (level as Level).label;
    }

    // Ghi nhận trước khi xử lý bên trong để số đi đúng thứ tự xuất hiện.
    if (spec.counter) numbered.push(block);

    const sourceValue = attributes.get("source");
    if (sourceValue) block.source = sourceValue;

    const children = (node.children ?? []).filter(isContent);
    if (spec.paragraphsOnly) {
      const other = children.find((child) => child.type !== "paragraph");
      if (other) fail(other, `Bên trong <${tag}> chỉ được viết đoạn văn.`);
    }
    const only = spec.onlyChildren;
    if (only) {
      const other = children.find((child) => child.type !== "mdxJsxFlowElement" || child.name !== only.tag);
      if (other) fail(other, `Trong <${tag}> chỉ được đặt các thẻ <${only.tag}>.`);
      if (children.length < only.min) {
        fail(node, `<${tag}> phải có ít nhất ${only.min} thẻ <${only.tag}>.`);
      }
    }
    block.children = children.map((child) => blockNode(child, tag));
    if (block.children.length === 0 && !spec.mayBeEmpty) fail(node, `<${tag}> không có nội dung.`);
    if (tag === "Figure") {
      Object.assign(block, figureArt(node, attributes.get("src") as string, attributes.get("alt") as string));
    }
    if (tag === "FastFigure") {
      block.fastScene = fastFigureArt(node, attributes);
    }
    if (tag === "DomainFigure") {
      block.domainFigure = domainFigureArt(node, attributes);
    }
    if (tag === "Audio") {
      block.audio = audioFile(node, attributes.get("src") as string, attributes.get("description") as string);
    }
    if (tag === "Video") {
      block.video = videoRef(node, attributes);
    }
    if (tag === "Simulation") {
      block.simulation = simulationFile(node, attributes.get("src") as string, attributes.get("description") as string, attributes.get("height"));
    }
    if (spec.wraps && (block.children.length !== 1 || block.children[0]?.type !== spec.wraps)) {
      fail(
        node,
        spec.wraps === "math"
          ? `<${tag}> phải chứa đúng một công thức riêng dòng: $$ ở một dòng, công thức, rồi $$ ở một dòng.`
          : `<${tag}> phải chứa đúng một bảng, không kèm nội dung khác.`,
      );
    }
    if (tag === "Exercise") checkExerciseOrder(node, children, block);
    return block;
  }

  function figureArt(node: SyntaxNode, src: string, alt: string): Pick<ContentBlock, "figure" | "image"> {
    figureCount += 1;
    try {
      // Mỗi hình một tiền tố, để mã bên trong hai hình không trùng nhau trên trang.
      const loaded = loadFigure(src, `mdxfig-${meta.id}-${figureCount}`);
      if ("image" in loaded) return { image: { ...loaded.image, lessonId: meta.id, alt } };
      return { figure: { svg: loaded.svg, width: loaded.width, alt } };
    } catch (error) {
      return fail(node, `Hình ${src}: ${(error as Error).message}`);
    }
  }

  function fastFigureArt(node: SyntaxNode, attributes: Map<string, string>): FastSceneBlock {
    const engine = attributes.get("engine") as string;
    if (!isFastComputeEngine(engine)) {
      return fail(
        node,
        `<FastFigure>: engine "${engine}" không hợp lệ. Chỉ nhận: ${FAST_COMPUTE_ENGINES.join(", ")}.`,
      );
    }
    const src = attributes.get("src");
    const preset = attributes.get("preset");
    if (!src && !preset) fail(node, "<FastFigure> phải có thuộc tính src hoặc preset.");
    if (src && preset) fail(node, "<FastFigure> chỉ dùng một trong hai thuộc tính src hoặc preset.");
    const interactiveRaw = attributes.get("interactive");
    if (interactiveRaw !== undefined && interactiveRaw !== "true" && interactiveRaw !== "false") {
      fail(node, '<FastFigure>: thuộc tính interactive chỉ nhận "true" hoặc "false".');
    }
    figureCount += 1;
    try {
      return loadFastFigure({
        engine,
        ...(src ? { src } : {}),
        ...(preset ? { preset } : {}),
        idPrefix: `mdxfig-${meta.id}-${figureCount}`,
        alt: attributes.get("alt") as string,
        ...(attributes.get("caption") ? { caption: attributes.get("caption") } : {}),
        ...(interactiveRaw === "true" ? { interactive: true } : {}),
      });
    } catch (error) {
      return fail(node, (error as Error).message);
    }
  }

  function domainFigureArt(node: SyntaxNode, attributes: Map<string, string>): DomainFigureBlock {
    const domain = attributes.get("domain") as string;
    if (!isDomainVisualDomain(domain)) {
      return fail(
        node,
        `<DomainFigure>: domain "${domain}" không hợp lệ. Chỉ nhận: ${DOMAIN_VISUAL_DOMAINS.join(", ")}.`,
      );
    }
    const component = attributes.get("component") as string;
    if (!isDomainVisualComponent(domain, component)) {
      return fail(
        node,
        `<DomainFigure>: component "${component}" không thuộc domain "${domain}". Chỉ nhận: ${DOMAIN_VISUAL_COMPONENTS[domain].join(", ")}.`,
      );
    }
    const rawData = attributes.get("data");
    const engine = attributes.get("engine");
    const src = attributes.get("src");
    if (!rawData && !(engine && src)) {
      return fail(node, "<DomainFigure>: phải có thuộc tính data hoặc cặp thuộc tính engine và src.");
    }
    if (rawData && src) {
      return fail(node, "<DomainFigure>: chỉ dùng một trong hai cách truyền data hoặc engine/src.");
    }
    let parsedData: unknown;
    let resolvedEngine: FastComputeEngine | undefined;
    if (src) {
      if (!engine || !isFastComputeEngine(engine)) {
        return fail(
          node,
          `<DomainFigure>: engine "${engine ?? ""}" không hợp lệ. Chỉ nhận: ${FAST_COMPUTE_ENGINES.join(", ")}.`,
        );
      }
      resolvedEngine = engine;
      try {
        parsedData = loadDomainFigure({ engine, src, domain, component });
      } catch (error) {
        return fail(node, (error as Error).message);
      }
    } else {
      try {
        parsedData = JSON.parse(rawData as string);
      } catch {
        return fail(node, "<DomainFigure>: thuộc tính data phải là chuỗi JSON hợp lệ.");
      }
    }
    if (!parsedData || typeof parsedData !== "object" || Array.isArray(parsedData)) {
      return fail(node, "<DomainFigure>: dữ liệu hình phải là một JSON object.");
    }
    const schemaCheck = validateDomainVisualData(component, parsedData as Record<string, unknown>);
    if (!schemaCheck.ok) {
      return fail(
        node,
        `<DomainFigure>: dữ liệu của "${component}" chưa hợp lệ (${schemaCheck.errors.join("; ")}).`,
      );
    }
    const widthRaw = attributes.get("width");
    let width: number | undefined;
    if (widthRaw !== undefined) {
      const parsedWidth = Number(widthRaw);
      if (!Number.isFinite(parsedWidth) || parsedWidth <= 0) {
        return fail(node, "<DomainFigure>: thuộc tính width phải là số dương.");
      }
      width = parsedWidth;
    }
    figureCount += 1;
    return {
      kind: "domain-figure",
      domain,
      component,
      ...(resolvedEngine ? { engine: resolvedEngine } : {}),
      data: parsedData as Record<string, unknown>,
      alt: attributes.get("alt") as string,
      ...(attributes.get("caption") ? { caption: attributes.get("caption") } : {}),
      ...(width !== undefined ? { width } : {}),
    };
  }

  function audioFile(node: SyntaxNode, src: string, description: string): AudioFile {
    if (!description.trim()) fail(node, "description không được để trống: hãy mô tả âm thanh bằng chữ.");
    try {
      return { file: loadAudio(src).file, lessonId: meta.id, description: description.trim() };
    } catch (error) {
      return fail(node, `Âm thanh ${src}: ${(error as Error).message}`);
    }
  }

  function videoRef(node: SyntaxNode, attributes: Map<string, string>): VideoRef {
    const provider = attributes.get("provider") as string;
    if (!isVideoProvider(provider)) {
      return fail(node, `provider "${provider}" chưa được hỗ trợ. Chỉ nhận: ${VIDEO_PROVIDERS.join(", ")}.`);
    }
    const video = attributes.get("video") as string;
    if (!isVideoId(provider, video)) {
      fail(
        node,
        provider === "youtube"
          ? `video "${video}" sai dạng: mã YouTube gồm đúng 11 ký tự chữ, số, gạch ngang hoặc gạch dưới.`
          : `video "${video}" sai dạng: mã Vimeo gồm 6 đến 12 chữ số.`,
      );
    }
    const description = (attributes.get("description") as string).trim();
    if (!description) fail(node, "description không được để trống: hãy mô tả video bằng chữ.");
    const startValue = attributes.get("start");
    let start: number | undefined;
    if (startValue !== undefined) {
      start = Number(startValue);
      if (!/^\d+$/.test(startValue) || start > VIDEO_START_MAX) {
        fail(node, `start phải là số nguyên giây từ 0 đến ${VIDEO_START_MAX}.`);
      }
    }
    return { provider, video, description, ...(start ? { start } : {}) };
  }

  function simulationFile(node: SyntaxNode, src: string, description: string, height: string | undefined): SimulationFile {
    let frame: number = SIMULATION_HEIGHT.default;
    if (height !== undefined) {
      const value = Number(height);
      if (!/^\d+$/.test(height) || value < SIMULATION_HEIGHT.min || value > SIMULATION_HEIGHT.max) {
        fail(node, `height phải là số nguyên từ ${SIMULATION_HEIGHT.min} đến ${SIMULATION_HEIGHT.max} (điểm ảnh).`);
      }
      frame = value;
    }
    if (!description.trim()) fail(node, "description không được để trống: hãy mô tả mô phỏng bằng chữ.");
    try {
      const loaded = loadSimulation(src);
      return { file: loaded.file, lessonId: meta.id, description: description.trim(), height: frame };
    } catch (error) {
      return fail(node, `Mô phỏng ${src}: ${(error as Error).message}`);
    }
  }

  /** Thứ tự bắt buộc: đề bài, rồi các Hint, rồi các Solution. */
  function checkExerciseOrder(node: SyntaxNode, sources: SyntaxNode[], block: ContentBlock) {
    // 0: đề bài, 1: gợi ý, 2: lời giải.
    const ranks = block.children.map((child) => {
      if (child.type !== "block") return 0;
      return child.tag === "Hint" ? 1 : child.tag === "Solution" ? 2 : 0;
    });
    if (ranks[0] !== 0) fail(node, "<Exercise> thiếu đề bài trước gợi ý và lời giải.");
    let reached = 0;
    ranks.forEach((rank, index) => {
      if (rank < reached) {
        fail(
          sources[index],
          reached === 2
            ? "Trong <Exercise>, sau <Solution> chỉ được có thêm <Solution>."
            : "Trong <Exercise>, sau <Hint> chỉ được có thêm <Hint> hoặc <Solution>.",
        );
      }
      reached = rank;
    });
  }

  function blockNode(node: SyntaxNode, parent: BlockTag | undefined): BlockNode {
    switch (node.type) {
      case "paragraph":
        return { type: "paragraph", children: inlineList(node.children) };
      case "table": {
        // Hàng đầu là tiêu đề cột. Ô thiếu ở hàng ngắn được để trống cho đủ cột.
        const [head, ...body] = (node.children ?? []).map((row) =>
          (row.children ?? []).map((cell) => inlineList(cell.children)),
        );
        const header = head ?? [];
        if (body.some((row) => row.length > header.length)) {
          fail(node, "Có hàng của bảng nhiều ô hơn hàng tiêu đề, nên ô thừa sẽ bị mất.");
        }
        return {
          type: "table",
          align: header.map((_, column) => node.align?.[column] ?? null),
          header,
          rows: body.map((row) => header.map((_, column) => row[column] ?? [])),
        };
      }
      case "code": {
        const language = node.lang ?? "";
        if (!language) {
          fail(node, "Đoạn mã phải ghi tên ngôn ngữ sau ba dấu huyền; không tô màu thì ghi text.");
        }
        if (!isCodeLanguage(language)) {
          return fail(node, `Ngôn ngữ "${language}" chưa được hỗ trợ. Các tên dùng được: ${CODE_LANGUAGES.join(", ")}.`);
        }
        if (node.meta) fail(node, `Sau tên ngôn ngữ không ghi thêm gì ("${node.meta}").`);
        return { type: "code", language, lines: highlightCode(String(node.value ?? ""), language) };
      }
      case "heading": {
        if (parent) fail(node, "Không đặt tiêu đề bên trong khối.");
        if (node.depth !== 2 && node.depth !== 3) {
          fail(node, "Chỉ dùng tiêu đề ## hoặc ###. Tiêu đề bài lấy từ title.");
        }
        return { type: "heading", depth: node.depth as 2 | 3, children: inlineList(node.children) };
      }
      case "list":
        return {
          type: "list",
          ordered: Boolean(node.ordered),
          start: node.start ?? 1,
          items: (node.children ?? []).map((item) => {
            if (typeof item.checked === "boolean") {
              fail(item, "Ô đánh dấu trong danh sách (- [ ]) chưa được hỗ trợ.");
            }
            return (item.children ?? []).filter(isContent).map((child) => {
              if (child.name === "Hint" || child.name === "Solution") {
                fail(child, `<${child.name}> phải đặt trực tiếp trong <Exercise>, không đặt trong danh sách.`);
              }
              return blockNode(child, parent);
            });
          }),
        };
      case "math": {
        const tex = String(node.value);
        return { type: "math", tex, html: mathHtml(node, tex, true) };
      }
      case "mdxJsxFlowElement": {
        if (node.name === "Ref") return { type: "paragraph", children: [reference(node)] };
        if (node.name && isBlockTag(node.name)) return contentBlock(node, node.name, parent);
        return unknownTag(node);
      }
      case "mdxjsEsm":
        return fail(node, "Không dùng import hoặc export trong bài.");
      case "mdxFlowExpression":
        return fail(node, "Không dùng biểu thức {...} trong bài.");
      default:
        return fail(node, `Cách viết này chưa được hỗ trợ (${node.type}).`);
    }
  }

  const blocks = topNodes
    .slice(1)
    .filter(isContent)
    .map((node) => blockNode(node, undefined));
  // Định nghĩa không được dùng sẽ biến mất khỏi trang, nên phải báo.
  for (const [name, definition] of definitions) {
    if (!usedNotes.has(name)) fail(definition, `Chú thích [^${name}] được định nghĩa nhưng không được dùng.`);
  }
  return { ...meta, blocks, ids, refs, numbered };
}

function readFrontMatter(text: string, file: string): { id: string; title: string } {
  let data: unknown;
  try {
    data = parseYaml(text);
  } catch (error) {
    throw new CompileError(file, `Phần đầu bài sai cú pháp YAML: ${(error as Error).message}`, 1, 1);
  }
  const record = (data ?? {}) as Record<string, unknown>;
  const unknown = Object.keys(record).filter((key) => key !== "id" && key !== "title");
  if (unknown.length) {
    throw new CompileError(file, `Phần đầu bài có trường lạ: ${unknown.join(", ")}.`, 1, 1);
  }
  const { id, title } = record;
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new CompileError(file, "Phần đầu bài thiếu id hoặc id sai dạng.", 1, 1);
  }
  if (typeof title !== "string" || !title.trim()) {
    throw new CompileError(file, "Phần đầu bài thiếu title.", 1, 1);
  }
  return { id, title };
}
