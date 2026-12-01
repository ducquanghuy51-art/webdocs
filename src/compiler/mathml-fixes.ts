// Sửa ba điểm trong MathML do KaTeX sinh ra:
//  1. Chữ có dấu trong \text{...} bị tách thành chữ gốc đội dấu rời, làm lệch dấu tiếng Việt.
//  2. Dấu đạo hàm bị bọc trong chỉ số trên, nên bị đẩy cao và nhỏ.
//  3. Tên hàm (sin, ln, lim...) dính vào toán hạng vì MathML không tự thêm khoảng.

interface Element {
  tag: string;
  /** Phần thuộc tính của thẻ mở, giữ nguyên như đầu vào. */
  attributes: string;
  selfClosing: boolean;
  children: Node[];
}

type Node = Element | string;

function parse(markup: string): Node[] {
  const root: Element = { tag: "#root", attributes: "", selfClosing: false, children: [] };
  const stack: Element[] = [root];
  for (const [token] of markup.matchAll(/<(?:"[^"]*"|[^"<>])*>|[^<]+/g)) {
    const parent = stack[stack.length - 1] as Element;
    if (!token.startsWith("<")) {
      parent.children.push(token);
    } else if (token.startsWith("</")) {
      stack.pop();
    } else {
      const selfClosing = token.endsWith("/>");
      const inner = token.slice(1, selfClosing ? -2 : -1);
      const tag = /^[^\s/]+/.exec(inner)?.[0] ?? "";
      const element: Element = {
        tag,
        attributes: inner.slice(tag.length),
        selfClosing,
        children: [],
      };
      parent.children.push(element);
      if (!selfClosing) stack.push(element);
    }
  }
  return root.children;
}

function serialize(node: Node): string {
  if (typeof node === "string") return node;
  if (node.selfClosing) return `<${node.tag}${node.attributes}/>`;
  return `<${node.tag}${node.attributes}>${node.children.map(serialize).join("")}</${node.tag}>`;
}

function element(tag: string, children: Node[], attributes = ""): Element {
  return { tag, attributes, selfClosing: false, children };
}

function textOf(node: Node | undefined): string {
  if (node === undefined) return "";
  return typeof node === "string" ? node : node.children.map(textOf).join("");
}

function is(node: Node | undefined, tag: string): node is Element {
  return typeof node === "object" && node.tag === tag;
}

/** Dấu rời KaTeX dùng khi tách chữ, đổi sang dấu kết hợp Unicode tương ứng. */
const COMBINING: Record<string, string> = {
  "ˊ": "́", // sắc
  "ˋ": "̀", // huyền
  "ˆ": "̂", // mũ
  "^": "̂",
  "˜": "̃", // ngã
  "~": "̃",
  "˘": "̆", // trăng
  "ˉ": "̄",
  "˙": "̇",
  "¨": "̈",
  "ˇ": "̌",
  "˚": "̊",
  "˝": "̋",
};

const DOTLESS: Record<string, string> = { "ı": "i", "ȷ": "j" };

/** Ghép lại chữ bị tách. Chỉ đụng tới <mtext>; \hat{x} dùng <mi> nên giữ nguyên. */
function composeAccent(node: Element): Node {
  if (node.tag !== "mover" || !/accent="true"/.test(node.attributes)) return node;
  const [base, mark] = node.children;
  const combining = COMBINING[textOf(mark)];
  if (!is(base, "mtext") || !is(mark, "mo") || !combining) return node;
  const letter = textOf(base);
  return element("mtext", [((DOTLESS[letter] ?? letter) + combining).normalize("NFC")]);
}

function mergeTexts(children: Node[]): Node[] {
  const result: Node[] = [];
  for (const child of children) {
    const previous = result[result.length - 1];
    if (is(child, "mtext") && !child.attributes && is(previous, "mtext") && !previous.attributes) {
      result[result.length - 1] = element("mtext", [
        (textOf(previous) + textOf(child)).normalize("NFC"),
      ]);
    } else {
      result.push(child);
    }
  }
  return result;
}

function inlinePrime(node: Element): Element {
  const [base, mark] = node.children;
  if (node.tag !== "msup" || !is(base, "mi") || !is(mark, "mo")) return node;
  if (!/^[′″‴⁗]+$/.test(textOf(mark))) return node;
  // Bọc trong mrow để thẻ cha vẫn nhận đúng một phần tử con.
  return element("mrow", [base, element("mo", mark.children, ' lspace="0em" rspace="0em"')]);
}

interface Alphabet {
  /** Mã đầu của từng dãy trong khối "Mathematical Alphanumeric Symbols". */
  upper: number;
  lower?: number;
  digit?: number;
  greekUpper?: number;
  greekLower?: number;
  /** Chữ đã có sẵn ở khối khác, nên vị trí tương ứng trong dãy bị bỏ trống. */
  exceptions?: Record<string, number>;
}

const ALPHABETS: Record<string, Alphabet> = {
  "double-struck": {
    upper: 0x1d538,
    lower: 0x1d552,
    digit: 0x1d7d8,
    exceptions: { C: 0x2102, H: 0x210d, N: 0x2115, P: 0x2119, Q: 0x211a, R: 0x211d, Z: 0x2124 },
  },
  script: {
    upper: 0x1d49c,
    lower: 0x1d4b6,
    exceptions: {
      B: 0x212c, E: 0x2130, F: 0x2131, H: 0x210b, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211b,
      e: 0x212f, g: 0x210a, o: 0x2134,
    },
  },
  fraktur: {
    upper: 0x1d504,
    lower: 0x1d51e,
    exceptions: { C: 0x212d, H: 0x210c, I: 0x2111, R: 0x211c, Z: 0x2128 },
  },
  bold: { upper: 0x1d400, lower: 0x1d41a, digit: 0x1d7ce, greekUpper: 0x1d6a8, greekLower: 0x1d6c2 },
  "bold-italic": { upper: 0x1d468, lower: 0x1d482, greekUpper: 0x1d71c, greekLower: 0x1d736 },
  "sans-serif": { upper: 0x1d5a0, lower: 0x1d5ba, digit: 0x1d7e2 },
  monospace: { upper: 0x1d670, lower: 0x1d68a, digit: 0x1d7f6 },
};

function styledCharacter(char: string, alphabet: Alphabet): string | undefined {
  const exception = alphabet.exceptions?.[char];
  if (exception !== undefined) return String.fromCodePoint(exception);
  const code = char.codePointAt(0) as number;
  const ranges: [string, string, number | undefined][] = [
    ["A", "Z", alphabet.upper],
    ["a", "z", alphabet.lower],
    ["0", "9", alphabet.digit],
    ["Α", "Ω", alphabet.greekUpper],
    ["α", "ω", alphabet.greekLower],
  ];
  for (const [first, last, base] of ranges) {
    if (base !== undefined && char >= first && char <= last) {
      return String.fromCodePoint(base + code - (first.codePointAt(0) as number));
    }
  }
  return undefined;
}

/**
 * Trình duyệt theo chuẩn MathML Core bỏ qua mathvariant (trừ "normal"), làm ℝ thành R.
 * Đổi sang đúng ký tự Unicode. Chuỗi có ký tự không đổi được thì giữ nguyên.
 */
function applyVariant(node: Element): Element {
  if (node.tag !== "mi" && node.tag !== "mn") return node;
  const variant = /\smathvariant="([^"]+)"/.exec(node.attributes)?.[1];
  const alphabet = variant ? ALPHABETS[variant] : undefined;
  if (!alphabet) return node;
  const styled = [...textOf(node)].map((char) => styledCharacter(char, alphabet));
  if (styled.some((char) => char === undefined)) return node;
  return {
    ...node,
    // "normal" để trình duyệt không tự nghiêng thêm một chữ cái đứng một mình.
    attributes: node.attributes.replace(/\smathvariant="[^"]+"/, ' mathvariant="normal"'),
    children: [styled.join("")],
  };
}

/** Ký tự vô hình KaTeX đặt sau tên hàm. */
const APPLY = "⁡";
/** Thẻ mà các con xếp thành một hàng, nên chèn thêm khoảng không đổi nghĩa. */
const ROWS = new Set(["math", "mrow", "mstyle", "msqrt", "mtd"]);
const SCRIPTS = new Set(["msub", "msup", "msubsup", "munder", "mover", "munderover"]);

function isApply(node: Node | undefined): boolean {
  return is(node, "mo") && textOf(node) === APPLY;
}

/** Phần tử này kết thúc bằng tên hàm, ví dụ "lim" có chỉ số dưới. */
function endsWithApply(node: Node | undefined): boolean {
  if (typeof node !== "object") return false;
  if (isApply(node)) return true;
  if (SCRIPTS.has(node.tag)) return endsWithApply(node.children[0]);
  return node.tag === "mrow" && endsWithApply(node.children[node.children.length - 1]);
}

function startsWithOpening(node: Node): boolean {
  return /^[([{⟨⌊⌈]/.test(textOf(node));
}

function isOperand(node: Node): boolean {
  if (typeof node !== "object") return false;
  if (node.tag === "mspace") return false;
  if (node.tag === "mo") return /^[)\]}⟩⌋⌉]$/.test(textOf(node));
  return true;
}

const thinSpace = (): Element => ({
  tag: "mspace",
  attributes: ' width="0.1667em"',
  selfClosing: true,
  children: [],
});

function spaceFunctionNames(children: Node[]): Node[] {
  const result: Node[] = [];
  children.forEach((child, index) => {
    const next = children[index + 1];
    // Tên hàm là phần tử đứng trước ký tự vô hình, hoặc phần tử đã chứa ký tự đó.
    const startsFunction = isApply(next) || (!isApply(child) && endsWithApply(child));
    const previous = result[result.length - 1];
    if (startsFunction && previous !== undefined && isOperand(previous)) result.push(thinSpace());
    result.push(child);
    if (endsWithApply(child) && next !== undefined && !startsWithOpening(next)) {
      result.push(thinSpace());
    }
  });
  return result;
}

function transform(node: Node): Node {
  if (typeof node === "string") return node;
  const children = node.children.map(transform);
  let current: Element = { ...node, children: mergeTexts(children) };
  const composed = composeAccent(current);
  if (composed !== current) return composed;
  current = applyVariant(inlinePrime(current));
  // Hàng gốc của một chỉ số (ví dụ mrow chứa "lim") không có phần tử đứng sau nên không đổi.
  if (ROWS.has(current.tag)) current = { ...current, children: spaceFunctionNames(current.children) };
  return current;
}

export function fixMathml(mathml: string): string {
  return parse(mathml).map(transform).map(serialize).join("");
}
