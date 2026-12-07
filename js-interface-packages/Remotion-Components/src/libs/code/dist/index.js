// src/libs/code/CodeWindow.tsx
import { useSafeFrame, useSafeVideoConfig, useVideoTheme } from "@lib/core";
import { interpolate, spring } from "remotion";

// src/libs/code/CodeContext.tsx
import { createContext, useContext } from "react";
import { jsx } from "react/jsx-runtime";
var CodeContext = createContext(null);
var CodeContextProvider = ({
  value,
  children
}) => /* @__PURE__ */ jsx(CodeContext.Provider, { value, children });
var useCodeContext = () => useContext(CodeContext);

// src/libs/code/tokenizers.ts
import { LIGHT_THEME } from "@lib/core";
var getSyntaxPalette = (mode = "dark") => mode === "light" ? {
  plain: LIGHT_THEME.colors.textPrimary,
  string: "#15803d",
  number: "#b45309",
  keyword: "#0369a1",
  type: "#6d28d9",
  builtin: "#0f766e",
  punctuation: "#64748b",
  comment: "#94a3b8",
  tag: "#be123c",
  attr: "#0369a1"
} : {
  plain: "#e2e8f0",
  string: "#86efac",
  number: "#fbbf24",
  keyword: "#38bdf8",
  type: "#c4b5fd",
  builtin: "#5eead4",
  punctuation: "#94a3b8",
  comment: "#64748b",
  tag: "#fb7185",
  attr: "#7dd3fc"
};
var JS_TS_KEYWORDS = /* @__PURE__ */ new Set([
  "import",
  "from",
  "export",
  "default",
  "const",
  "let",
  "var",
  "return",
  "if",
  "else",
  "for",
  "while",
  "do",
  "switch",
  "case",
  "break",
  "continue",
  "function",
  "class",
  "extends",
  "implements",
  "new",
  "try",
  "catch",
  "finally",
  "throw",
  "async",
  "await",
  "of",
  "in",
  "typeof",
  "instanceof",
  "type",
  "interface",
  "enum",
  "true",
  "false",
  "null",
  "undefined",
  "void",
  "as"
]);
var JS_TS_TYPES = /* @__PURE__ */ new Set([
  "number",
  "string",
  "boolean",
  "unknown",
  "never",
  "any",
  "object",
  "Promise",
  "Array",
  "Record",
  "React",
  "FC"
]);
var PYTHON_KEYWORDS = /* @__PURE__ */ new Set([
  "False",
  "None",
  "True",
  "and",
  "as",
  "assert",
  "async",
  "await",
  "break",
  "class",
  "continue",
  "def",
  "del",
  "elif",
  "else",
  "except",
  "finally",
  "for",
  "from",
  "global",
  "if",
  "import",
  "in",
  "is",
  "lambda",
  "nonlocal",
  "not",
  "or",
  "pass",
  "raise",
  "return",
  "try",
  "while",
  "with",
  "yield"
]);
var PYTHON_BUILTINS = /* @__PURE__ */ new Set([
  "abs",
  "all",
  "any",
  "bin",
  "bool",
  "dict",
  "enumerate",
  "filter",
  "float",
  "input",
  "int",
  "len",
  "list",
  "map",
  "max",
  "min",
  "open",
  "pow",
  "print",
  "range",
  "reversed",
  "round",
  "set",
  "sorted",
  "str",
  "sum",
  "tuple",
  "type",
  "zip",
  "self"
]);
var CPP_KEYWORDS = /* @__PURE__ */ new Set([
  "alignas",
  "auto",
  "bool",
  "break",
  "case",
  "catch",
  "char",
  "class",
  "const",
  "constexpr",
  "continue",
  "default",
  "delete",
  "do",
  "double",
  "else",
  "enum",
  "explicit",
  "false",
  "float",
  "for",
  "friend",
  "if",
  "inline",
  "int",
  "long",
  "namespace",
  "new",
  "nullptr",
  "operator",
  "private",
  "protected",
  "public",
  "return",
  "short",
  "signed",
  "sizeof",
  "static",
  "struct",
  "switch",
  "template",
  "this",
  "throw",
  "true",
  "try",
  "typedef",
  "typename",
  "unsigned",
  "using",
  "virtual",
  "void",
  "while"
]);
var CPP_STD_TYPES = /* @__PURE__ */ new Set([
  "std",
  "vector",
  "string",
  "map",
  "unordered_map",
  "set",
  "unordered_set",
  "pair",
  "queue",
  "priority_queue",
  "stack",
  "deque",
  "array",
  "cin",
  "cout",
  "endl",
  "sort",
  "max",
  "min",
  "swap",
  "size_t"
]);
var SQL_KEYWORDS = /* @__PURE__ */ new Set([
  "SELECT",
  "FROM",
  "WHERE",
  "JOIN",
  "INNER",
  "LEFT",
  "RIGHT",
  "FULL",
  "OUTER",
  "ON",
  "AS",
  "AND",
  "OR",
  "NOT",
  "IN",
  "IS",
  "NULL",
  "GROUP",
  "BY",
  "HAVING",
  "ORDER",
  "ASC",
  "DESC",
  "LIMIT",
  "OFFSET",
  "DISTINCT",
  "INSERT",
  "INTO",
  "VALUES",
  "UPDATE",
  "SET",
  "DELETE",
  "CREATE",
  "TABLE",
  "ALTER",
  "DROP",
  "PRIMARY",
  "FOREIGN",
  "KEY",
  "REFERENCES",
  "DEFAULT",
  "CHECK",
  "UNIQUE",
  "UNION",
  "ALL",
  "CASE",
  "WHEN",
  "THEN",
  "ELSE",
  "END",
  "LIKE",
  "BETWEEN",
  "EXISTS",
  "CREATE",
  "VIEW",
  "INDEX"
]);
var SQL_BUILTINS = /* @__PURE__ */ new Set([
  "COUNT",
  "SUM",
  "AVG",
  "MIN",
  "MAX",
  "COALESCE",
  "CAST",
  "ROUND",
  "LOWER",
  "UPPER",
  "LENGTH",
  "NOW",
  "DATE",
  "INT",
  "INTEGER",
  "VARCHAR",
  "TEXT",
  "REAL",
  "BOOLEAN",
  "DECIMAL",
  "FLOAT"
]);
var tokenizeJsTs = (line, mode = "dark") => {
  const pal = getSyntaxPalette(mode);
  const tokens = [];
  const regex = /(\/\/.*$|\/\*.*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*\b|[^\s\w$'"]+|\s+)/g;
  let match = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = pal.plain;
    if (val.startsWith("//") || val.startsWith("/*")) {
      color = pal.comment;
    } else if (val.startsWith("'") || val.startsWith('"') || val.startsWith("`")) {
      color = pal.string;
    } else if (/^\d/.test(val)) {
      color = pal.number;
    } else if (JS_TS_KEYWORDS.has(val)) {
      color = pal.keyword;
    } else if (JS_TS_TYPES.has(val) || /^[A-Z]/.test(val)) {
      color = pal.type;
    } else if (/^[=<>+\-*/{}()[\],.;:!&|?]+$/.test(val)) {
      color = pal.punctuation;
    }
    tokens.push({ text: val, color });
    match = regex.exec(line);
  }
  return tokens;
};
var tokenizePython = (line, mode = "dark") => {
  const pal = getSyntaxPalette(mode);
  const tokens = [];
  const regex = /(#.*$|f?"""[\s\S]*?"""|f?'''[\s\S]*?'''|[frbuFRBU]?'(?:\\.|[^'\\])*'|[frbuFRBU]?"(?:\\.|[^"\\])*"|@\w+|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|[^\s\w'"]+|\s+)/g;
  let match = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = pal.plain;
    if (val.startsWith("#")) {
      color = pal.comment;
    } else if (val.startsWith("'") || val.startsWith('"') || /^[frbuFRBU]+['"]/.test(val)) {
      color = pal.string;
    } else if (val.startsWith("@")) {
      color = pal.type;
    } else if (/^\d/.test(val)) {
      color = pal.number;
    } else if (PYTHON_KEYWORDS.has(val)) {
      color = pal.keyword;
    } else if (PYTHON_BUILTINS.has(val)) {
      color = pal.builtin;
    } else if (/^[A-Z]/.test(val)) {
      color = pal.type;
    } else if (/^[=<>+\-*/{}()[\],.;:%!&|^~]+$/.test(val)) {
      color = pal.punctuation;
    }
    tokens.push({ text: val, color });
    match = regex.exec(line);
  }
  return tokens;
};
var tokenizeCpp = (line, mode = "dark") => {
  const pal = getSyntaxPalette(mode);
  const tokens = [];
  const regex = /(\/\/.*$|\/\*.*?\*\/|^\s*#\s*(?:include|define|ifdef|ifndef|endif|pragma)\b|<[A-Za-z0-9_./+]+>|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?(?:LL|ll|ULL|ull|f|F)?\b|\b[A-Za-z_]\w*\b|[^\s\w'"]+|\s+)/g;
  let match = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = pal.plain;
    if (val.startsWith("//") || val.startsWith("/*")) {
      color = pal.comment;
    } else if (val.trimStart().startsWith("#")) {
      color = pal.tag;
    } else if (val.startsWith("<") && val.endsWith(">") && val.length > 2 || val.startsWith("'") || val.startsWith('"')) {
      color = pal.string;
    } else if (/^\d/.test(val)) {
      color = pal.number;
    } else if (CPP_KEYWORDS.has(val)) {
      color = pal.keyword;
    } else if (CPP_STD_TYPES.has(val) || /^[A-Z]/.test(val)) {
      color = pal.type;
    } else if (/^[=<>+\-*/{}()[\],.;:&|!~^%]+$/.test(val)) {
      color = pal.punctuation;
    }
    tokens.push({ text: val, color });
    match = regex.exec(line);
  }
  return tokens;
};
var tokenizeSql = (line, mode = "dark") => {
  const pal = getSyntaxPalette(mode);
  const tokens = [];
  const regex = /(--.*$|\/\*.*?\*\/|'(?:''|[^'])*'|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|[^\s\w'"]+|\s+)/g;
  let match = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = pal.plain;
    const upper = val.toUpperCase();
    if (val.startsWith("--") || val.startsWith("/*")) {
      color = pal.comment;
    } else if (val.startsWith("'") || val.startsWith('"')) {
      color = pal.string;
    } else if (/^\d/.test(val)) {
      color = pal.number;
    } else if (SQL_KEYWORDS.has(upper)) {
      color = pal.keyword;
    } else if (SQL_BUILTINS.has(upper)) {
      color = pal.builtin;
    } else if (/^[=<>+\-*/(),.;*!]+$/.test(val)) {
      color = pal.punctuation;
    }
    tokens.push({ text: val, color });
    match = regex.exec(line);
  }
  return tokens;
};
var tokenizeHtml = (line, mode = "dark") => {
  const pal = getSyntaxPalette(mode);
  const tokens = [];
  const regex = /(<!--.*?-->|<\/?[A-Za-z][A-Za-z0-9:-]*|\/>|>|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b[A-Za-z_:][A-Za-z0-9_.:-]*(?=\s*=)|\s+|[^\s<>'"]+)/g;
  let match = regex.exec(line);
  while (match !== null) {
    const val = match[0];
    let color = pal.plain;
    if (val.startsWith("<!--")) {
      color = pal.comment;
    } else if (val.startsWith("<") || val === ">" || val === "/>") {
      color = pal.tag;
    } else if (val.startsWith("'") || val.startsWith('"')) {
      color = pal.string;
    } else if (/^[A-Za-z_:]/.test(val) && line[match.index + val.length] === "=") {
      color = pal.attr;
    } else if (val === "=") {
      color = pal.punctuation;
    }
    tokens.push({ text: val, color });
    match = regex.exec(line);
  }
  return tokens;
};
var tokenizePlain = (line, mode = "dark") => {
  if (!line) return [];
  return [{ text: line, color: getSyntaxPalette(mode).plain }];
};
var getTokenizerForLanguage = (language) => {
  switch (language) {
    case "python":
      return tokenizePython;
    case "cpp":
      return tokenizeCpp;
    case "sql":
      return tokenizeSql;
    case "html":
      return tokenizeHtml;
    case "plain":
      return tokenizePlain;
    case "js":
    case "ts":
    default:
      return tokenizeJsTs;
  }
};
var inferCodeLanguage = (filename, languageLabel) => {
  const label = (languageLabel ?? "").trim().toLowerCase();
  const file = (filename ?? "").trim().toLowerCase();
  if (label.includes("python") || label === "py" || file.endsWith(".py")) {
    return "python";
  }
  if (label.includes("c++") || label === "cpp" || file.endsWith(".cpp") || file.endsWith(".cc") || file.endsWith(".hpp") || file.endsWith(".h")) {
    return "cpp";
  }
  if (label.includes("sql") || file.endsWith(".sql")) {
    return "sql";
  }
  if (label.includes("html") || label.includes("xml") || file.endsWith(".html") || file.endsWith(".htm")) {
    return "html";
  }
  if (label === "plain" || label === "text" || file.endsWith(".txt")) {
    return "plain";
  }
  if (label.includes("javascript") || label === "js" || file.endsWith(".js") || file.endsWith(".jsx")) {
    return "js";
  }
  return "ts";
};
var tokenizeCodeLine = (line, mode = "dark", language = "ts") => {
  return getTokenizerForLanguage(language)(line, mode);
};
var sliceTokensToLength = (tokens, maxChars) => {
  if (maxChars <= 0) return [];
  let remaining = maxChars;
  const out = [];
  for (const tok of tokens) {
    if (remaining <= 0) break;
    if (tok.text.length <= remaining) {
      out.push(tok);
      remaining -= tok.text.length;
    } else {
      out.push({ text: tok.text.slice(0, remaining), color: tok.color });
      remaining = 0;
    }
  }
  return out;
};

// src/libs/code/CodeWindow.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var CodeWindow = ({
  filename = "index.tsx",
  languageLabel = "TypeScript",
  language,
  tabs,
  activeTabId,
  showWindowControls = false,
  footer,
  maxVisibleLines,
  scrollToLine,
  scrollOffsetLines: scrollOffsetLinesProp,
  paddingTop = 24,
  paddingBottom = 24,
  tokenizeLine,
  children,
  width = 1120,
  fontSize = 24,
  lineHeight = 40,
  style
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const { fps } = useSafeVideoConfig();
  const activeTab = tabs && tabs.length > 0 ? tabs.find((tab) => tab.id === activeTabId) ?? tabs[0] : void 0;
  const resolvedFilename = activeTab?.filename ?? filename;
  const resolvedLanguageLabel = activeTab?.languageLabel ?? languageLabel;
  const resolvedLanguage = language ?? inferCodeLanguage(resolvedFilename, resolvedLanguageLabel);
  const resolvedTokenizer = tokenizeLine ?? getTokenizerForLanguage(resolvedLanguage);
  let scrollOffsetLines = scrollOffsetLinesProp ?? 0;
  if (scrollOffsetLinesProp === void 0 && maxVisibleLines && maxVisibleLines > 0 && scrollToLine && scrollToLine > 1) {
    const targetOffset = Math.max(0, scrollToLine - Math.max(1, Math.ceil(maxVisibleLines * 0.45)));
    const scrollProgress = spring({
      frame,
      fps,
      config: { damping: 22, stiffness: 120 }
    });
    scrollOffsetLines = interpolate(scrollProgress, [0, 1], [0, targetOffset]);
  }
  const windowStyle = {
    width,
    maxWidth: "100%",
    backgroundColor: theme.colors.surfaceCode,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 14,
    fontFamily: theme.typography.monoFamily,
    fontSize,
    lineHeight: `${lineHeight}px`,
    boxSizing: "border-box",
    ...style
  };
  const headerStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    padding: tabs && tabs.length > 0 ? "0 22px 0 18px" : "14px 22px",
    minHeight: 50,
    backgroundColor: theme.colors.surfaceCodeHeader,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
    borderBottom: `1px solid ${theme.colors.borderSubtle}`,
    fontFamily: theme.typography.fontFamily,
    boxSizing: "border-box"
  };
  const bodyStyle = {
    position: "relative",
    width: "100%",
    boxSizing: "border-box"
  };
  const viewportHeight = maxVisibleLines && maxVisibleLines > 0 ? maxVisibleLines * lineHeight + paddingTop + paddingBottom : void 0;
  const viewportStyle = viewportHeight ? {
    position: "relative",
    width: "100%",
    height: viewportHeight,
    clipPath: "inset(0px -2000px 0px -2000px)",
    boxSizing: "border-box"
  } : {
    position: "relative",
    width: "100%",
    boxSizing: "border-box"
  };
  const scrollTrackStyle = {
    position: "relative",
    width: "100%",
    transform: scrollOffsetLines > 0 ? `translateY(${-scrollOffsetLines * lineHeight}px)` : void 0,
    boxSizing: "border-box"
  };
  return /* @__PURE__ */ jsxs("div", { style: windowStyle, children: [
    /* @__PURE__ */ jsxs("div", { style: headerStyle, children: [
      /* @__PURE__ */ jsxs(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 14,
            minWidth: 0,
            flex: 1
          },
          children: [
            showWindowControls && /* @__PURE__ */ jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 7,
                  flexShrink: 0
                },
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ jsx2(
                    "span",
                    {
                      style: {
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: theme.colors.danger,
                        opacity: 0.85
                      }
                    }
                  ),
                  /* @__PURE__ */ jsx2(
                    "span",
                    {
                      style: {
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: theme.colors.warning,
                        opacity: 0.85
                      }
                    }
                  ),
                  /* @__PURE__ */ jsx2(
                    "span",
                    {
                      style: {
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: theme.colors.success,
                        opacity: 0.85
                      }
                    }
                  )
                ]
              }
            ),
            tabs && tabs.length > 0 ? /* @__PURE__ */ jsx2(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "stretch",
                  gap: 4,
                  overflowX: "hidden"
                },
                children: tabs.map((tab) => {
                  const isActive = tab.id === activeTab?.id;
                  return /* @__PURE__ */ jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 8,
                        padding: "13px 16px",
                        fontSize: 16,
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? theme.colors.textPrimary : theme.colors.textMuted,
                        backgroundColor: isActive ? theme.colors.surfaceCode : "transparent",
                        borderBottom: isActive ? `2px solid ${theme.colors.accent}` : "2px solid transparent",
                        whiteSpace: "nowrap"
                      },
                      children: [
                        /* @__PURE__ */ jsx2("span", { children: tab.filename }),
                        tab.modified && /* @__PURE__ */ jsx2(
                          "span",
                          {
                            style: {
                              width: 7,
                              height: 7,
                              borderRadius: "50%",
                              backgroundColor: theme.colors.warning
                            }
                          }
                        )
                      ]
                    },
                    tab.id
                  );
                })
              }
            ) : /* @__PURE__ */ jsx2(
              "span",
              {
                style: {
                  fontSize: 18,
                  fontWeight: 600,
                  color: theme.colors.textSecondary,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                },
                children: resolvedFilename
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx2(
        "span",
        {
          style: {
            fontSize: 15,
            color: theme.colors.textMuted,
            flexShrink: 0,
            whiteSpace: "nowrap"
          },
          children: resolvedLanguageLabel
        }
      )
    ] }),
    /* @__PURE__ */ jsx2("div", { style: bodyStyle, children: /* @__PURE__ */ jsx2(
      CodeContextProvider,
      {
        value: {
          fontSize,
          lineHeight,
          paddingTop,
          paddingBottom,
          scrollOffsetLines,
          language: resolvedLanguage,
          tokenizeLine: resolvedTokenizer
        },
        children: /* @__PURE__ */ jsx2("div", { style: viewportStyle, children: /* @__PURE__ */ jsx2("div", { style: scrollTrackStyle, children }) })
      }
    ) }),
    footer && /* @__PURE__ */ jsx2(
      "div",
      {
        style: {
          padding: "10px 22px",
          backgroundColor: theme.colors.surfaceCodeHeader,
          borderTop: `1px solid ${theme.colors.borderSubtle}`,
          borderBottomLeftRadius: 13,
          borderBottomRightRadius: 13,
          fontFamily: theme.typography.fontFamily,
          fontSize: 15,
          color: theme.colors.textSecondary,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between"
        },
        children: footer
      }
    )
  ] });
};

// src/libs/code/CodeReveal.tsx
import { useSafeFrame as useSafeFrame2, useVideoTheme as useVideoTheme2 } from "@lib/core";
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var getLeadingSpaces = (line, indentSize) => {
  let spaces = 0;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === " ") {
      spaces += 1;
    } else if (ch === "	") {
      spaces += indentSize;
    } else {
      break;
    }
  }
  return spaces;
};
var CodeReveal = ({
  lines,
  mode = "line",
  framesPerStep = 8,
  charsPerFrame = 1.6,
  delayFrames = 0,
  fontSize,
  lineHeight,
  paddingTop,
  paddingBottom,
  showLineNumbers = true,
  showCursor = true,
  showIndentGuides = false,
  indentSize = 2,
  revealGroups,
  tokenizeLine,
  style
}) => {
  const theme = useVideoTheme2();
  const codeCtx = useCodeContext();
  const frame = useSafeFrame2();
  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;
  const safeIndentSize = Math.max(1, indentSize);
  const isBeforeDelay = frame < delayFrames;
  const localFrame = Math.max(0, frame - delayFrames);
  let visibleLineCount = 0;
  const revealedLineSet = /* @__PURE__ */ new Set();
  let groupCursorLine = -1;
  if (!isBeforeDelay) {
    if (mode === "line") {
      if (revealGroups && revealGroups.length > 0) {
        const revealedGroupCount = Math.min(
          revealGroups.length,
          Math.floor(localFrame / Math.max(1, framesPerStep)) + 1
        );
        for (let g = 0; g < revealedGroupCount; g += 1) {
          for (const lineNum of revealGroups[g]) {
            revealedLineSet.add(lineNum);
            if (g === revealedGroupCount - 1) {
              groupCursorLine = Math.max(groupCursorLine, lineNum);
            }
          }
        }
      } else {
        visibleLineCount = Math.min(
          lines.length,
          Math.floor(localFrame / Math.max(1, framesPerStep)) + 1
        );
      }
    } else {
      visibleLineCount = lines.length;
    }
  }
  const totalCharBudget = isBeforeDelay ? 0 : Math.floor(localFrame * charsPerFrame);
  let remainingChars = totalCharBudget;
  const cursorVisible = !isBeforeDelay && showCursor && Math.floor(localFrame / 15) % 2 === 0;
  return /* @__PURE__ */ jsx3(
    "div",
    {
      style: {
        paddingTop: resolvedPaddingTop,
        paddingBottom: resolvedPaddingBottom,
        paddingLeft: 24,
        paddingRight: 28,
        fontSize: resolvedFontSize,
        lineHeight: `${resolvedLineHeight}px`,
        fontFamily: theme.typography.monoFamily,
        ...style
      },
      children: lines.map((line, idx) => {
        const lineNum = idx + 1;
        let displayText = "";
        let hasCursor = false;
        if (!isBeforeDelay) {
          if (mode === "line") {
            if (revealGroups && revealGroups.length > 0) {
              if (revealedLineSet.has(lineNum)) {
                displayText = line;
                hasCursor = lineNum === groupCursorLine;
              }
            } else if (idx < visibleLineCount) {
              displayText = line;
              hasCursor = idx === visibleLineCount - 1 && visibleLineCount <= lines.length;
            }
          } else if (remainingChars > 0) {
            if (remainingChars >= line.length) {
              displayText = line;
              remainingChars -= line.length + 1;
              if (idx === lines.length - 1) {
                hasCursor = true;
              }
            } else {
              displayText = line.slice(0, remainingChars);
              remainingChars = 0;
              hasCursor = true;
            }
          } else if (idx === 0 && totalCharBudget === 0) {
            hasCursor = true;
          }
        }
        const fullTokens = resolvedTokenizer(line, theme.mode);
        const tokens = mode === "typewriter" ? sliceTokensToLength(fullTokens, displayText.length) : displayText.length > 0 ? fullTokens : [];
        const lineVisible = !isBeforeDelay && (mode === "line" ? revealGroups && revealGroups.length > 0 ? revealedLineSet.has(lineNum) : idx < visibleLineCount : displayText.length > 0 || hasCursor);
        const indentLevels = showIndentGuides && line.trim().length > 0 ? Math.floor(getLeadingSpaces(line, safeIndentSize) / safeIndentSize) : 0;
        return /* @__PURE__ */ jsxs2(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              height: resolvedLineHeight,
              whiteSpace: "pre",
              opacity: lineVisible ? 1 : 0
            },
            children: [
              showLineNumbers && /* @__PURE__ */ jsx3(
                "span",
                {
                  style: {
                    minWidth: 42,
                    marginRight: 24,
                    textAlign: "right",
                    color: theme.colors.textMuted,
                    fontVariantNumeric: "tabular-nums",
                    userSelect: "none"
                  },
                  children: lineNum
                }
              ),
              /* @__PURE__ */ jsxs2("span", { style: { position: "relative", display: "inline-block" }, children: [
                indentLevels > 0 && Array.from({ length: indentLevels }, (_, gIdx) => /* @__PURE__ */ jsx3(
                  "span",
                  {
                    "aria-hidden": "true",
                    style: {
                      position: "absolute",
                      left: `${gIdx * safeIndentSize}ch`,
                      top: 0,
                      bottom: 0,
                      width: 1,
                      backgroundColor: theme.colors.borderSubtle,
                      pointerEvents: "none"
                    }
                  },
                  `ig-${gIdx}`
                )),
                tokens.map((tok, tIdx) => /* @__PURE__ */ jsx3("span", { style: { color: tok.color }, children: tok.text }, `tok-${tIdx}`)),
                hasCursor && cursorVisible && /* @__PURE__ */ jsx3(
                  "span",
                  {
                    style: {
                      display: "inline-block",
                      width: 11,
                      height: Math.round(resolvedFontSize * 1.05),
                      backgroundColor: theme.colors.accent,
                      verticalAlign: "middle",
                      marginLeft: 2
                    }
                  }
                )
              ] })
            ]
          },
          `cr-${idx}`
        );
      })
    }
  );
};

// src/libs/code/LineHighlighter.tsx
import { useSafeFrame as useSafeFrame3, useSafeVideoConfig as useSafeVideoConfig2, useVideoTheme as useVideoTheme3 } from "@lib/core";
import { interpolate as interpolate2, spring as spring2 } from "remotion";
import { jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
var colorWithAlpha = (hexOrCss, alpha, fallback) => {
  const hex = hexOrCss.trim().replace("#", "");
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    const r = parseInt(hex[0] + hex[0], 16);
    const g = parseInt(hex[1] + hex[1], 16);
    const b = parseInt(hex[2] + hex[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};
var getLeadingSpaces2 = (line, indentSize) => {
  let spaces = 0;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === " ") {
      spaces += 1;
    } else if (ch === "	") {
      spaces += indentSize;
    } else {
      break;
    }
  }
  return spaces;
};
var isInAnyRange = (lineNum, ranges) => ranges.some(([start, end]) => lineNum >= Math.min(start, end) && lineNum <= Math.max(start, end));
var findInlineSpans = (line, highlights, defaultColor) => {
  const spans = [];
  for (const h of highlights) {
    if (!h.match) continue;
    const color = h.color ?? defaultColor;
    const targetOcc = h.occurrence;
    let searchFrom = 0;
    let count = 0;
    while (searchFrom <= line.length - h.match.length) {
      const idx = line.indexOf(h.match, searchFrom);
      if (idx === -1) break;
      count += 1;
      if (targetOcc === void 0 ? count === 1 : targetOcc === 0 || count === targetOcc) {
        spans.push({ start: idx, end: idx + h.match.length, color });
        if (targetOcc !== 0) break;
      }
      searchFrom = idx + Math.max(1, h.match.length);
    }
  }
  return spans;
};
var applyInlineSpansToTokens = (tokens, spans) => {
  if (spans.length === 0) {
    return tokens.map((t) => ({ text: t.text, color: t.color }));
  }
  const out = [];
  let cursor = 0;
  for (const tok of tokens) {
    const tokStart = cursor;
    const tokEnd = cursor + tok.text.length;
    cursor = tokEnd;
    const cutPoints = /* @__PURE__ */ new Set([tokStart, tokEnd]);
    for (const sp of spans) {
      if (sp.start > tokStart && sp.start < tokEnd) cutPoints.add(sp.start);
      if (sp.end > tokStart && sp.end < tokEnd) cutPoints.add(sp.end);
    }
    const sortedCuts = Array.from(cutPoints).sort((a, b) => a - b);
    for (let i = 0; i < sortedCuts.length - 1; i += 1) {
      const segStart = sortedCuts[i];
      const segEnd = sortedCuts[i + 1];
      if (segEnd <= segStart) continue;
      const activeSpan = spans.find((sp) => segStart >= sp.start && segEnd <= sp.end);
      out.push({
        text: tok.text.slice(segStart - tokStart, segEnd - tokStart),
        color: tok.color,
        highlightColor: activeSpan?.color
      });
    }
  }
  return out;
};
var LineHighlighter = ({
  lines,
  focusRange,
  prevFocusRange,
  focusRanges,
  steps,
  inlineHighlights,
  delayFrames = 0,
  dimOpacity = 0.32,
  fontSize,
  lineHeight,
  paddingTop,
  paddingBottom,
  showLineNumbers = true,
  showIndentGuides = false,
  indentSize = 2,
  accentColor,
  tokenizeLine,
  style
}) => {
  const theme = useVideoTheme3();
  const codeCtx = useCodeContext();
  const baseAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame3();
  const { fps } = useSafeVideoConfig2();
  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;
  const safeIndentSize = Math.max(1, indentSize);
  let targetRange;
  let sourceRange;
  let targetAllRanges;
  let sourceAllRanges;
  let activeAccent = baseAccent;
  let progress = 1;
  if (steps && steps.length > 0) {
    const sortedSteps = [...steps].sort((a, b) => a.startFrame - b.startFrame);
    let activeIdx = 0;
    for (let i = 0; i < sortedSteps.length; i += 1) {
      if (frame >= sortedSteps[i].startFrame) {
        activeIdx = i;
      }
    }
    const currStep = sortedSteps[activeIdx];
    const prevStep = activeIdx > 0 ? sortedSteps[activeIdx - 1] : currStep;
    targetRange = currStep.range;
    sourceRange = prevStep.range;
    targetAllRanges = [
      currStep.range,
      ...currStep.extraRanges ?? [],
      ...focusRanges ?? []
    ];
    sourceAllRanges = [
      prevStep.range,
      ...prevStep.extraRanges ?? [],
      ...focusRanges ?? []
    ];
    activeAccent = currStep.color ?? baseAccent;
    if (activeIdx > 0) {
      progress = spring2({
        frame: Math.max(0, frame - currStep.startFrame),
        fps,
        config: { damping: 20, stiffness: 130 }
      });
    }
  } else {
    const fallbackRange = focusRange ?? focusRanges?.[0] ?? [1, 1];
    targetRange = fallbackRange;
    sourceRange = prevFocusRange ?? fallbackRange;
    const extraStatic = (focusRanges ?? []).filter(
      ([s, e]) => s !== fallbackRange[0] || e !== fallbackRange[1]
    );
    targetAllRanges = [fallbackRange, ...extraStatic];
    sourceAllRanges = prevFocusRange ? [prevFocusRange, ...extraStatic] : targetAllRanges;
    if (prevFocusRange) {
      const localFrame = Math.max(0, frame - delayFrames);
      progress = spring2({
        frame: localFrame,
        fps,
        config: { damping: 20, stiffness: 130 }
      });
    }
  }
  const currentStart = interpolate2(progress, [0, 1], [sourceRange[0], targetRange[0]]);
  const currentEnd = interpolate2(progress, [0, 1], [sourceRange[1], targetRange[1]]);
  const barTop = resolvedPaddingTop + (currentStart - 1) * resolvedLineHeight;
  const barHeight = Math.max(
    resolvedLineHeight,
    (currentEnd - currentStart + 1) * resolvedLineHeight
  );
  const primaryBarSoft = activeAccent === theme.colors.accent ? theme.colors.accentSoft : colorWithAlpha(activeAccent, 0.22, theme.colors.accentSoft);
  const staticExtraBars = targetAllRanges.slice(1);
  return /* @__PURE__ */ jsxs3(
    "div",
    {
      style: {
        position: "relative",
        paddingTop: resolvedPaddingTop,
        paddingBottom: resolvedPaddingBottom,
        paddingLeft: 24,
        paddingRight: 28,
        fontSize: resolvedFontSize,
        lineHeight: `${resolvedLineHeight}px`,
        fontFamily: theme.typography.monoFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx4(
          "div",
          {
            style: {
              position: "absolute",
              left: 0,
              right: 0,
              top: barTop,
              height: barHeight,
              backgroundColor: primaryBarSoft,
              borderLeft: `4px solid ${activeAccent}`,
              pointerEvents: "none"
            }
          }
        ),
        staticExtraBars.map(([s, e], rIdx) => {
          const start = Math.min(s, e);
          const end = Math.max(s, e);
          return /* @__PURE__ */ jsx4(
            "div",
            {
              style: {
                position: "absolute",
                left: 0,
                right: 0,
                top: resolvedPaddingTop + (start - 1) * resolvedLineHeight,
                height: Math.max(resolvedLineHeight, (end - start + 1) * resolvedLineHeight),
                backgroundColor: primaryBarSoft,
                borderLeft: `4px solid ${activeAccent}`,
                pointerEvents: "none"
              }
            },
            `extra-bar-${rIdx}`
          );
        }),
        lines.map((line, idx) => {
          const lineNum = idx + 1;
          const inTarget = isInAnyRange(lineNum, targetAllRanges);
          const inPrev = isInAnyRange(lineNum, sourceAllRanges);
          const targetOpacity = inTarget ? 1 : dimOpacity;
          const startOpacity = inPrev ? 1 : dimOpacity;
          const lineOpacity = interpolate2(progress, [0, 1], [startOpacity, targetOpacity]);
          const tokens = resolvedTokenizer(line, theme.mode);
          const lineInlineHighlights = inlineHighlights ? inlineHighlights.filter((h) => h.line === lineNum) : [];
          const inlineSpans = lineInlineHighlights.length > 0 ? findInlineSpans(line, lineInlineHighlights, activeAccent) : [];
          const styledSegments = applyInlineSpansToTokens(tokens, inlineSpans);
          const indentLevels = showIndentGuides && line.trim().length > 0 ? Math.floor(getLeadingSpaces2(line, safeIndentSize) / safeIndentSize) : 0;
          return /* @__PURE__ */ jsxs3(
            "div",
            {
              style: {
                position: "relative",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                height: resolvedLineHeight,
                whiteSpace: "pre",
                opacity: lineOpacity
              },
              children: [
                showLineNumbers && /* @__PURE__ */ jsx4(
                  "span",
                  {
                    style: {
                      minWidth: 42,
                      marginRight: 24,
                      textAlign: "right",
                      color: inTarget ? activeAccent : theme.colors.textMuted,
                      fontVariantNumeric: "tabular-nums",
                      userSelect: "none"
                    },
                    children: lineNum
                  }
                ),
                /* @__PURE__ */ jsxs3("span", { style: { position: "relative", display: "inline-block" }, children: [
                  indentLevels > 0 && Array.from({ length: indentLevels }, (_, gIdx) => /* @__PURE__ */ jsx4(
                    "span",
                    {
                      "aria-hidden": "true",
                      style: {
                        position: "absolute",
                        left: `${gIdx * safeIndentSize}ch`,
                        top: 0,
                        bottom: 0,
                        width: 1,
                        backgroundColor: theme.colors.borderSubtle,
                        pointerEvents: "none"
                      }
                    },
                    `ig-${gIdx}`
                  )),
                  styledSegments.map(
                    (seg, tIdx) => seg.highlightColor ? /* @__PURE__ */ jsx4(
                      "span",
                      {
                        style: {
                          color: seg.color,
                          backgroundColor: colorWithAlpha(
                            seg.highlightColor,
                            0.26,
                            theme.colors.accentSoft
                          ),
                          borderBottom: `2px solid ${seg.highlightColor}`,
                          borderRadius: 4,
                          padding: "1px 2px"
                        },
                        children: seg.text
                      },
                      `tok-${tIdx}`
                    ) : /* @__PURE__ */ jsx4("span", { style: { color: seg.color }, children: seg.text }, `tok-${tIdx}`)
                  )
                ] })
              ]
            },
            `lh-${idx}`
          );
        })
      ]
    }
  );
};

// src/libs/code/CodeAnnotation.tsx
import { interpolate as interpolate3 } from "remotion";
import { Fade, Latex, SpringSlide, useSafeFrame as useSafeFrame4, useVideoTheme as useVideoTheme4 } from "@lib/core";
import { jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
var CodeAnnotation = ({
  targetLine,
  targetRange,
  side = "right",
  maxWidth,
  text,
  latex,
  lineHeight,
  paddingTop,
  headerHeight = 0,
  accentColor,
  delayFrames = 0,
  style
}) => {
  const theme = useVideoTheme4();
  const codeCtx = useCodeContext();
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;
  const resolvedAccent = accentColor ?? theme.colors.warning;
  const frame = useSafeFrame4();
  const arrowProgress = interpolate3(frame - delayFrames, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const startLine = targetRange ? Math.min(targetRange[0], targetRange[1]) : targetLine ?? 1;
  const endLine = targetRange ? Math.max(targetRange[0], targetRange[1]) : targetLine ?? 1;
  const isRange = Boolean(targetRange && endLine > startLine);
  const centerLine = (startLine + endLine) / 2;
  const targetY = headerHeight + resolvedPaddingTop + (centerLine - 0.5) * resolvedLineHeight;
  const rangeSpanHeight = Math.max(48, (endLine - startLine + 1) * resolvedLineHeight);
  const isBottomLayout = side === "bottom" || side === "inline-below";
  const effectiveMaxWidth = maxWidth ?? (isBottomLayout ? 540 : void 0);
  const calloutCard = /* @__PURE__ */ jsxs4(
    "div",
    {
      style: {
        backgroundColor: theme.colors.surfaceOverlay,
        border: `1.5px solid ${resolvedAccent}`,
        borderRadius: 10,
        padding: "12px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        maxWidth: effectiveMaxWidth,
        whiteSpace: effectiveMaxWidth ? "normal" : "nowrap",
        lineHeight: 1.35
      },
      children: [
        /* @__PURE__ */ jsx5("span", { style: { fontSize: 22, fontWeight: 600, color: theme.colors.textPrimary }, children: text }),
        latex && /* @__PURE__ */ jsx5(Latex, { latex, fontSize: 22, color: resolvedAccent })
      ]
    }
  );
  if (isBottomLayout) {
    const bottomY = headerHeight + resolvedPaddingTop + endLine * resolvedLineHeight + 6;
    return /* @__PURE__ */ jsxs4(
      "div",
      {
        style: {
          position: "absolute",
          left: 68,
          top: bottomY,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 4,
          pointerEvents: "none",
          fontFamily: theme.typography.fontFamily,
          zIndex: 4,
          ...style
        },
        children: [
          /* @__PURE__ */ jsxs4(
            "svg",
            {
              width: 36,
              height: 32,
              viewBox: "0 0 36 32",
              "aria-hidden": "true",
              style: { display: "block", maxWidth: "100%", height: "auto" },
              children: [
                /* @__PURE__ */ jsx5(
                  "path",
                  {
                    d: "M 18 30 L 18 10",
                    fill: "none",
                    stroke: resolvedAccent,
                    strokeWidth: 3.5,
                    strokeLinecap: "round",
                    strokeDasharray: 24,
                    strokeDashoffset: 24 * (1 - arrowProgress)
                  }
                ),
                /* @__PURE__ */ jsx5("polygon", { points: "18,2 10,14 26,14", fill: resolvedAccent, opacity: arrowProgress })
              ]
            }
          ),
          /* @__PURE__ */ jsx5(Fade, { delayFrames: delayFrames + 6, inFrames: 14, children: /* @__PURE__ */ jsx5(SpringSlide, { delayFrames: delayFrames + 6, fromX: 0, fromY: 12, children: calloutCard }) })
        ]
      }
    );
  }
  const isLeft = side === "left";
  const braceSvgWidth = 72;
  const braceH = rangeSpanHeight;
  const midY = braceH / 2;
  const topPad = 6;
  const botPad = braceH - 6;
  const rightBracePath = `M 8 ${topPad} Q 22 ${topPad} 22 ${Math.min(midY - 6, topPad + 16)} L 22 ${Math.max(topPad + 16, midY - 8)} Q 22 ${midY} 34 ${midY} Q 22 ${midY} 22 ${Math.min(botPad - 16, midY + 8)} L 22 ${Math.max(midY + 6, botPad - 16)} Q 22 ${botPad} 8 ${botPad}`;
  const leftBracePath = `M 64 ${topPad} Q 50 ${topPad} 50 ${Math.min(midY - 6, topPad + 16)} L 50 ${Math.max(topPad + 16, midY - 8)} Q 50 ${midY} 38 ${midY} Q 50 ${midY} 50 ${Math.min(botPad - 16, midY + 8)} L 50 ${Math.max(midY + 6, botPad - 16)} Q 50 ${botPad} 64 ${botPad}`;
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      style: {
        position: "absolute",
        ...isLeft ? { right: "100%", marginRight: 14, flexDirection: "row-reverse" } : { left: "100%", marginLeft: 14, flexDirection: "row" },
        top: targetY,
        transform: "translateY(-50%)",
        display: "flex",
        alignItems: "center",
        gap: 14,
        pointerEvents: "none",
        fontFamily: theme.typography.fontFamily,
        zIndex: 4,
        ...style
      },
      children: [
        isRange ? /* @__PURE__ */ jsxs4(
          "svg",
          {
            width: braceSvgWidth,
            height: braceH,
            viewBox: `0 0 ${braceSvgWidth} ${braceH}`,
            "aria-hidden": "true",
            style: { display: "block", maxWidth: "100%", height: "auto" },
            children: [
              /* @__PURE__ */ jsx5(
                "path",
                {
                  d: isLeft ? leftBracePath : rightBracePath,
                  fill: "none",
                  stroke: resolvedAccent,
                  strokeWidth: 3,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeDasharray: braceH * 2,
                  strokeDashoffset: braceH * 2 * (1 - arrowProgress)
                }
              ),
              /* @__PURE__ */ jsx5(
                "path",
                {
                  d: isLeft ? `M 38 ${midY} L 6 ${midY}` : `M 34 ${midY} L 66 ${midY}`,
                  fill: "none",
                  stroke: resolvedAccent,
                  strokeWidth: 3,
                  strokeLinecap: "round",
                  strokeDasharray: 36,
                  strokeDashoffset: 36 * (1 - arrowProgress)
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxs4(
          "svg",
          {
            width: 88,
            height: 56,
            viewBox: "0 0 88 56",
            "aria-hidden": "true",
            style: { display: "block", maxWidth: "100%", height: "auto" },
            children: [
              /* @__PURE__ */ jsx5(
                "path",
                {
                  d: isLeft ? "M 4 28 Q 40 28 76 28" : "M 84 28 Q 48 28 12 28",
                  fill: "none",
                  stroke: resolvedAccent,
                  strokeWidth: 3.5,
                  strokeLinecap: "round",
                  strokeDasharray: 76,
                  strokeDashoffset: 76 * (1 - arrowProgress)
                }
              ),
              /* @__PURE__ */ jsx5(
                "polygon",
                {
                  points: isLeft ? "84,28 70,20 70,36" : "4,28 18,20 18,36",
                  fill: resolvedAccent,
                  opacity: arrowProgress
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx5(Fade, { delayFrames: delayFrames + 6, inFrames: 14, children: /* @__PURE__ */ jsx5(SpringSlide, { delayFrames: delayFrames + 6, fromX: isLeft ? -18 : 18, fromY: 0, children: calloutCard }) })
      ]
    }
  );
};

// src/libs/code/CodeDiff.tsx
import React2 from "react";
import { ClipWipe, Fade as Fade2, useVideoTheme as useVideoTheme5 } from "@lib/core";
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
var colorWithAlpha2 = (hexOrCss, alpha, fallback) => {
  const hex = hexOrCss.trim().replace("#", "");
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    const r = parseInt(hex[0] + hex[0], 16);
    const g = parseInt(hex[1] + hex[1], 16);
    const b = parseInt(hex[2] + hex[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};
var isWordChar = (ch) => /[A-Za-z0-9_$]/.test(ch);
var computeChangedSpan = (oldStr, newStr) => {
  if (oldStr === newStr) return { oldSpan: null, newSpan: null };
  const minLen = Math.min(oldStr.length, newStr.length);
  let prefix = 0;
  while (prefix < minLen && oldStr[prefix] === newStr[prefix]) {
    prefix += 1;
  }
  while (prefix > 0 && isWordChar(oldStr[prefix - 1]) && (isWordChar(oldStr[prefix] ?? "") || isWordChar(newStr[prefix] ?? ""))) {
    prefix -= 1;
  }
  let suffix = 0;
  while (suffix < minLen - prefix && oldStr[oldStr.length - 1 - suffix] === newStr[newStr.length - 1 - suffix]) {
    suffix += 1;
  }
  while (suffix > 0 && isWordChar(oldStr[oldStr.length - suffix]) && (isWordChar(oldStr[oldStr.length - suffix - 1] ?? "") || isWordChar(newStr[newStr.length - suffix - 1] ?? ""))) {
    suffix -= 1;
  }
  const oldEnd = oldStr.length - suffix;
  const newEnd = newStr.length - suffix;
  return {
    oldSpan: oldEnd > prefix ? { start: prefix, end: oldEnd } : null,
    newSpan: newEnd > prefix ? { start: prefix, end: newEnd } : null
  };
};
var annotateDiffRows = (rows, highlightWordDiff) => {
  let nextOld = 1;
  let nextNew = 1;
  const annotated = rows.map((row, idx) => {
    let oldNum = null;
    let newNum = null;
    if (row.type === "unchanged") {
      oldNum = row.oldLineNumber ?? nextOld;
      newNum = row.newLineNumber ?? nextNew;
      nextOld = oldNum + 1;
      nextNew = newNum + 1;
    } else if (row.type === "removed") {
      oldNum = row.oldLineNumber ?? nextOld;
      nextOld = oldNum + 1;
    } else {
      newNum = row.newLineNumber ?? nextNew;
      nextNew = newNum + 1;
    }
    return { row, idx, oldNum, newNum, wordSpan: null };
  });
  if (highlightWordDiff) {
    let i = 0;
    while (i < annotated.length) {
      if (annotated[i].row.type === "removed") {
        const removedStart = i;
        while (i < annotated.length && annotated[i].row.type === "removed") i += 1;
        const addedStart = i;
        while (i < annotated.length && annotated[i].row.type === "added") i += 1;
        const pairCount = Math.min(addedStart - removedStart, i - addedStart);
        for (let k = 0; k < pairCount; k += 1) {
          const oldEntry = annotated[removedStart + k];
          const newEntry = annotated[addedStart + k];
          const { oldSpan, newSpan } = computeChangedSpan(oldEntry.row.text, newEntry.row.text);
          oldEntry.wordSpan = oldSpan;
          newEntry.wordSpan = newSpan;
        }
      } else {
        i += 1;
      }
    }
  }
  return annotated;
};
var renderTokensWithDiffSpan = (tokens, span, highlightBg) => {
  if (!span) {
    return tokens.map((tok, tIdx) => /* @__PURE__ */ jsx6("span", { style: { color: tok.color }, children: tok.text }, `dtok-${tIdx}`));
  }
  const nodes = [];
  let cursor = 0;
  tokens.forEach((tok, tIdx) => {
    const tokStart = cursor;
    const tokEnd = cursor + tok.text.length;
    cursor = tokEnd;
    const cutPoints = /* @__PURE__ */ new Set([tokStart, tokEnd]);
    if (span.start > tokStart && span.start < tokEnd) cutPoints.add(span.start);
    if (span.end > tokStart && span.end < tokEnd) cutPoints.add(span.end);
    const cuts = Array.from(cutPoints).sort((a, b) => a - b);
    for (let i = 0; i < cuts.length - 1; i += 1) {
      const s = cuts[i];
      const e = cuts[i + 1];
      if (e <= s) continue;
      const inChanged = s >= span.start && e <= span.end;
      nodes.push(
        /* @__PURE__ */ jsx6(
          "span",
          {
            style: {
              color: tok.color,
              ...inChanged ? {
                backgroundColor: highlightBg,
                borderRadius: 4,
                padding: "1px 0"
              } : void 0
            },
            children: tok.text.slice(s - tokStart, e - tokStart)
          },
          `dtok-${tIdx}-${i}`
        )
      );
    }
  });
  return nodes;
};
var buildSplitPairs = (annotated) => {
  const pairs = [];
  let i = 0;
  let pairIdx = 0;
  while (i < annotated.length) {
    const entry = annotated[i];
    if (entry.row.type === "unchanged") {
      pairs.push({ left: entry, right: entry, idx: pairIdx });
      pairIdx += 1;
      i += 1;
    } else if (entry.row.type === "removed") {
      const removedGroup = [];
      while (i < annotated.length && annotated[i].row.type === "removed") {
        removedGroup.push(annotated[i]);
        i += 1;
      }
      const addedGroup = [];
      while (i < annotated.length && annotated[i].row.type === "added") {
        addedGroup.push(annotated[i]);
        i += 1;
      }
      const count = Math.max(removedGroup.length, addedGroup.length);
      for (let k = 0; k < count; k += 1) {
        pairs.push({
          left: removedGroup[k] ?? null,
          right: addedGroup[k] ?? null,
          idx: pairIdx
        });
        pairIdx += 1;
      }
    } else {
      pairs.push({ left: null, right: entry, idx: pairIdx });
      pairIdx += 1;
      i += 1;
    }
  }
  return pairs;
};
var CodeDiff = ({
  rows,
  layout = "unified",
  highlightWordDiff = true,
  delayFrames = 0,
  revealAddFrames = 20,
  staggerFrames = 4,
  fontSize,
  lineHeight,
  paddingTop,
  paddingBottom,
  showLineNumbers = true,
  tokenizeLine,
  style
}) => {
  const theme = useVideoTheme5();
  const codeCtx = useCodeContext();
  const resolvedFontSize = fontSize ?? codeCtx?.fontSize ?? 24;
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;
  const resolvedPaddingBottom = paddingBottom ?? codeCtx?.paddingBottom ?? 24;
  const resolvedTokenizer = tokenizeLine ?? codeCtx?.tokenizeLine ?? tokenizeCodeLine;
  const isLight = theme.mode === "light";
  const removedBg = colorWithAlpha2(theme.colors.danger, isLight ? 0.12 : 0.16, "rgba(239, 68, 68, 0.16)");
  const addedBg = colorWithAlpha2(theme.colors.success, isLight ? 0.14 : 0.16, "rgba(52, 211, 153, 0.16)");
  const removedWordBg = colorWithAlpha2(theme.colors.danger, isLight ? 0.28 : 0.34, "rgba(239, 68, 68, 0.32)");
  const addedWordBg = colorWithAlpha2(theme.colors.success, isLight ? 0.28 : 0.34, "rgba(52, 211, 153, 0.32)");
  const annotated = annotateDiffRows(rows, highlightWordDiff);
  if (layout === "split") {
    const splitPairs = buildSplitPairs(annotated);
    const renderCell = (entry, side, pairIdx) => {
      if (!entry) {
        return /* @__PURE__ */ jsx6(
          "div",
          {
            style: {
              height: resolvedLineHeight,
              backgroundColor: colorWithAlpha2(theme.colors.borderSubtle, 0.18, "transparent"),
              borderRight: side === "left" ? `1px solid ${theme.colors.borderSubtle}` : void 0
            }
          }
        );
      }
      const { row, oldNum, newNum, wordSpan } = entry;
      const tokens = resolvedTokenizer(row.text, theme.mode);
      const isRemoved = row.type === "removed";
      const isAdded = row.type === "added";
      const bgColor = isRemoved ? removedBg : isAdded ? addedBg : "transparent";
      const wordBg = isRemoved ? removedWordBg : addedWordBg;
      const lineNumber = side === "left" ? oldNum : newNum;
      const prefix = isRemoved ? "-" : isAdded ? "+" : " ";
      const prefixColor = isRemoved ? theme.colors.danger : isAdded ? theme.colors.success : theme.colors.textMuted;
      const cellContent = /* @__PURE__ */ jsxs5(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            height: resolvedLineHeight,
            paddingLeft: 16,
            paddingRight: 18,
            backgroundColor: bgColor,
            borderRight: side === "left" ? `1px solid ${theme.colors.borderSubtle}` : void 0,
            whiteSpace: "pre",
            overflow: "hidden",
            opacity: isRemoved ? 0.78 : 1
          },
          children: [
            showLineNumbers && /* @__PURE__ */ jsx6(
              "span",
              {
                style: {
                  minWidth: 32,
                  marginRight: 12,
                  textAlign: "right",
                  color: theme.colors.textMuted,
                  fontVariantNumeric: "tabular-nums",
                  userSelect: "none",
                  flexShrink: 0
                },
                children: lineNumber ?? ""
              }
            ),
            /* @__PURE__ */ jsx6(
              "span",
              {
                style: {
                  width: 20,
                  fontWeight: 700,
                  color: prefixColor,
                  userSelect: "none",
                  flexShrink: 0
                },
                children: prefix
              }
            ),
            /* @__PURE__ */ jsx6(
              "span",
              {
                style: {
                  textDecoration: isRemoved && !wordSpan ? "line-through" : "none"
                },
                children: renderTokensWithDiffSpan(tokens, wordSpan, wordBg)
              }
            )
          ]
        }
      );
      if (isAdded) {
        return /* @__PURE__ */ jsx6(Fade2, { delayFrames: delayFrames + pairIdx * staggerFrames, inFrames: 10, children: /* @__PURE__ */ jsx6(
          ClipWipe,
          {
            direction: "ltr",
            delayFrames: delayFrames + pairIdx * staggerFrames,
            durationFrames: revealAddFrames,
            children: cellContent
          }
        ) }, `split-r-${pairIdx}`);
      }
      return cellContent;
    };
    return /* @__PURE__ */ jsx6(
      "div",
      {
        style: {
          paddingTop: resolvedPaddingTop,
          paddingBottom: resolvedPaddingBottom,
          fontSize: resolvedFontSize,
          lineHeight: `${resolvedLineHeight}px`,
          fontFamily: theme.typography.monoFamily,
          ...style
        },
        children: splitPairs.map((pair) => /* @__PURE__ */ jsxs5(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)"
            },
            children: [
              renderCell(pair.left, "left", pair.idx),
              renderCell(pair.right, "right", pair.idx)
            ]
          },
          `spair-${pair.idx}`
        ))
      }
    );
  }
  return /* @__PURE__ */ jsx6(
    "div",
    {
      style: {
        paddingTop: resolvedPaddingTop,
        paddingBottom: resolvedPaddingBottom,
        fontSize: resolvedFontSize,
        lineHeight: `${resolvedLineHeight}px`,
        fontFamily: theme.typography.monoFamily,
        ...style
      },
      children: annotated.map(({ row, idx, oldNum, newNum, wordSpan }) => {
        const tokens = resolvedTokenizer(row.text, theme.mode);
        const bgColor = row.type === "removed" ? removedBg : row.type === "added" ? addedBg : "transparent";
        const wordBg = row.type === "removed" ? removedWordBg : addedWordBg;
        const prefix = row.type === "removed" ? "-" : row.type === "added" ? "+" : " ";
        const prefixColor = row.type === "removed" ? theme.colors.danger : row.type === "added" ? theme.colors.success : theme.colors.textMuted;
        const lineNode = /* @__PURE__ */ jsxs5(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              height: resolvedLineHeight,
              paddingLeft: 24,
              paddingRight: 28,
              backgroundColor: bgColor,
              whiteSpace: "pre",
              opacity: row.type === "removed" ? 0.74 : 1
            },
            children: [
              showLineNumbers && /* @__PURE__ */ jsxs5(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    flexDirection: "row",
                    gap: 8,
                    marginRight: 16,
                    color: theme.colors.textMuted,
                    fontVariantNumeric: "tabular-nums",
                    userSelect: "none",
                    flexShrink: 0
                  },
                  children: [
                    /* @__PURE__ */ jsx6("span", { style: { minWidth: 30, textAlign: "right" }, children: oldNum ?? "" }),
                    /* @__PURE__ */ jsx6("span", { style: { minWidth: 30, textAlign: "right" }, children: newNum ?? "" })
                  ]
                }
              ),
              /* @__PURE__ */ jsx6(
                "span",
                {
                  style: {
                    width: 24,
                    fontWeight: 700,
                    color: prefixColor,
                    userSelect: "none"
                  },
                  children: prefix
                }
              ),
              /* @__PURE__ */ jsx6(
                "span",
                {
                  style: {
                    textDecoration: row.type === "removed" && !wordSpan ? "line-through" : "none"
                  },
                  children: renderTokensWithDiffSpan(tokens, wordSpan, wordBg)
                }
              )
            ]
          }
        );
        if (row.type === "added") {
          return /* @__PURE__ */ jsx6(Fade2, { delayFrames: delayFrames + idx * staggerFrames, inFrames: 10, children: /* @__PURE__ */ jsx6(
            ClipWipe,
            {
              direction: "ltr",
              delayFrames: delayFrames + idx * staggerFrames,
              durationFrames: revealAddFrames,
              children: lineNode
            }
          ) }, `diff-${idx}`);
        }
        return /* @__PURE__ */ jsx6(React2.Fragment, { children: lineNode }, `diff-${idx}`);
      })
    }
  );
};

// src/libs/code/TerminalConsole.tsx
import { toRgba, useSafeFrame as useSafeFrame5, useSafeVideoConfig as useSafeVideoConfig3, useVideoTheme as useVideoTheme6 } from "@lib/core";
import { interpolate as interpolate4, spring as spring3 } from "remotion";
import { Fragment, jsx as jsx7, jsxs as jsxs6 } from "react/jsx-runtime";
var TerminalConsole = ({
  title = "Terminal",
  shellLabel = "bash",
  defaultPrompt = "$ ",
  lines,
  width = 1040,
  fontSize = 22,
  lineHeight = 36,
  paddingTop = 20,
  paddingBottom = 20,
  staggerFrames,
  lineIntervalFrames = 14,
  delayFrames = 0,
  showWindowControls = true,
  showCursor = true,
  maxVisibleLines,
  footer,
  style
}) => {
  const theme = useVideoTheme6();
  const frame = useSafeFrame5();
  const { fps } = useSafeVideoConfig3();
  const resolvedStagger = staggerFrames ?? lineIntervalFrames;
  const resolvedStarts = lines.map(
    (line, idx) => line.startFrame ?? delayFrames + idx * resolvedStagger
  );
  let latestVisibleIdx = -1;
  for (let i = 0; i < lines.length; i += 1) {
    if (frame >= resolvedStarts[i]) {
      latestVisibleIdx = i;
    }
  }
  let scrollOffsetLines = 0;
  if (maxVisibleLines && maxVisibleLines > 0 && latestVisibleIdx + 1 > maxVisibleLines) {
    const targetOffset = latestVisibleIdx + 1 - maxVisibleLines;
    const latestStart = resolvedStarts[latestVisibleIdx] ?? 0;
    const p = spring3({
      frame: Math.max(0, frame - latestStart),
      fps,
      config: { damping: 22, stiffness: 140 }
    });
    const prevOffset = Math.max(0, latestVisibleIdx - maxVisibleLines);
    scrollOffsetLines = interpolate4(p, [0, 1], [prevOffset, targetOffset]);
  }
  const cursorBlinkOn = showCursor && Math.floor(Math.max(0, frame) / 15) % 2 === 0;
  const stderrBg = toRgba(
    theme.colors.danger,
    theme.mode === "light" ? 0.1 : 0.14,
    "rgba(248, 113, 113, 0.14)"
  );
  const stdinBg = toRgba(
    theme.colors.warning,
    theme.mode === "light" ? 0.1 : 0.12,
    "rgba(251, 191, 36, 0.12)"
  );
  const viewportHeight = maxVisibleLines && maxVisibleLines > 0 ? maxVisibleLines * lineHeight + paddingTop + paddingBottom : void 0;
  return /* @__PURE__ */ jsxs6(
    "div",
    {
      role: "region",
      "aria-label": "Terminal console output",
      style: {
        width,
        maxWidth: "100%",
        backgroundColor: theme.colors.surfaceCode,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        fontFamily: theme.typography.monoFamily,
        fontSize,
        lineHeight: `${lineHeight}px`,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs6(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 20px",
              backgroundColor: theme.colors.surfaceCodeHeader,
              borderBottom: `1px solid ${theme.colors.borderSubtle}`,
              fontFamily: theme.typography.fontFamily
            },
            children: [
              /* @__PURE__ */ jsxs6("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 12 }, children: [
                showWindowControls && /* @__PURE__ */ jsxs6(
                  "div",
                  {
                    style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 7 },
                    "aria-hidden": "true",
                    children: [
                      /* @__PURE__ */ jsx7(
                        "span",
                        {
                          style: {
                            width: 11,
                            height: 11,
                            borderRadius: "50%",
                            backgroundColor: theme.colors.danger,
                            opacity: 0.85
                          }
                        }
                      ),
                      /* @__PURE__ */ jsx7(
                        "span",
                        {
                          style: {
                            width: 11,
                            height: 11,
                            borderRadius: "50%",
                            backgroundColor: theme.colors.warning,
                            opacity: 0.85
                          }
                        }
                      ),
                      /* @__PURE__ */ jsx7(
                        "span",
                        {
                          style: {
                            width: 11,
                            height: 11,
                            borderRadius: "50%",
                            backgroundColor: theme.colors.success,
                            opacity: 0.85
                          }
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs6("svg", { width: 18, height: 18, viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ jsx7(
                    "polyline",
                    {
                      points: "4 17 10 11 4 5",
                      fill: "none",
                      stroke: theme.colors.accent,
                      strokeWidth: 2.5,
                      strokeLinecap: "round",
                      strokeLinejoin: "round"
                    }
                  ),
                  /* @__PURE__ */ jsx7(
                    "line",
                    {
                      x1: 12,
                      y1: 19,
                      x2: 20,
                      y2: 19,
                      stroke: theme.colors.textSecondary,
                      strokeWidth: 2.5,
                      strokeLinecap: "round"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx7("span", { style: { fontSize: 17, fontWeight: 600, color: theme.colors.textSecondary }, children: title })
              ] }),
              /* @__PURE__ */ jsx7("span", { style: { fontSize: 14, color: theme.colors.textMuted }, children: shellLabel })
            ]
          }
        ),
        /* @__PURE__ */ jsx7(
          "div",
          {
            style: {
              position: "relative",
              height: viewportHeight,
              overflow: viewportHeight ? "hidden" : "visible",
              paddingTop,
              paddingBottom,
              boxSizing: "border-box"
            },
            children: /* @__PURE__ */ jsx7(
              "div",
              {
                style: {
                  transform: scrollOffsetLines > 0 ? `translateY(${-scrollOffsetLines * lineHeight}px)` : void 0
                },
                children: lines.map((line, idx) => {
                  const startFrame = resolvedStarts[idx];
                  const isVisible = frame >= startFrame;
                  const localFrame = Math.max(0, frame - startFrame);
                  const kind = line.kind ?? "stdout";
                  const shouldType = line.typewriter ?? (kind === "command" || kind === "stdin");
                  let visibleText = "";
                  if (isVisible) {
                    if (shouldType) {
                      const cps = line.charsPerFrame ?? 2.2;
                      const budget = Math.floor(localFrame * cps);
                      visibleText = line.text.slice(0, budget);
                    } else {
                      visibleText = line.text;
                    }
                  }
                  const promptText = kind === "command" ? line.prompt ?? defaultPrompt : kind === "stdin" ? line.prompt ?? "" : "";
                  let textColor = theme.colors.textPrimary;
                  let rowBg = "transparent";
                  let promptColor = theme.colors.accent;
                  if (kind === "stderr") {
                    textColor = theme.colors.danger;
                    rowBg = stderrBg;
                  } else if (kind === "success") {
                    textColor = theme.colors.success;
                  } else if (kind === "info") {
                    textColor = theme.colors.textMuted;
                  } else if (kind === "stdin") {
                    promptColor = theme.colors.textSecondary;
                    textColor = theme.colors.warning;
                    rowBg = stdinBg;
                  } else if (kind === "stdout") {
                    textColor = theme.colors.textSecondary;
                  }
                  const lineOpacity = isVisible ? shouldType ? 1 : interpolate4(localFrame, [0, 6], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp"
                  }) : 0;
                  const showLineCursor = cursorBlinkOn && idx === latestVisibleIdx && isVisible;
                  return /* @__PURE__ */ jsx7(
                    "div",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        height: lineHeight,
                        paddingLeft: 22,
                        paddingRight: 22,
                        backgroundColor: isVisible ? rowBg : "transparent",
                        opacity: lineOpacity,
                        whiteSpace: "pre"
                      },
                      children: kind === "blank" ? /* @__PURE__ */ jsx7("span", { children: " " }) : /* @__PURE__ */ jsxs6(Fragment, { children: [
                        promptText && /* @__PURE__ */ jsx7(
                          "span",
                          {
                            style: {
                              color: promptColor,
                              fontWeight: kind === "command" ? 700 : 500
                            },
                            children: promptText
                          }
                        ),
                        /* @__PURE__ */ jsx7(
                          "span",
                          {
                            style: {
                              color: textColor,
                              fontWeight: kind === "command" || kind === "stdin" ? 600 : 400
                            },
                            children: visibleText
                          }
                        ),
                        kind === "stdin" && isVisible && /* @__PURE__ */ jsx7(
                          "span",
                          {
                            style: {
                              marginLeft: 10,
                              fontSize: Math.max(12, Math.round(fontSize * 0.56)),
                              padding: "1px 7px",
                              borderRadius: 5,
                              backgroundColor: toRgba(
                                theme.colors.warning,
                                0.2,
                                "rgba(251, 191, 36, 0.2)"
                              ),
                              color: theme.colors.warning,
                              fontFamily: theme.typography.fontFamily,
                              fontWeight: 600
                            },
                            children: "stdin"
                          }
                        ),
                        showLineCursor && /* @__PURE__ */ jsx7(
                          "span",
                          {
                            style: {
                              display: "inline-block",
                              width: 10,
                              height: Math.round(fontSize * 0.96),
                              backgroundColor: theme.colors.accent,
                              marginLeft: 4,
                              verticalAlign: "middle"
                            }
                          }
                        )
                      ] })
                    },
                    `term-${idx}`
                  );
                })
              }
            )
          }
        ),
        footer && /* @__PURE__ */ jsx7(
          "div",
          {
            style: {
              padding: "10px 20px",
              backgroundColor: theme.colors.surfaceCodeHeader,
              borderTop: `1px solid ${theme.colors.borderSubtle}`,
              fontFamily: theme.typography.fontFamily,
              fontSize: 14,
              color: theme.colors.textSecondary,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between"
            },
            children: footer
          }
        )
      ]
    }
  );
};

// src/libs/code/PseudocodeBlock.tsx
import { Latex as Latex2, useSafeFrame as useSafeFrame6, useSafeVideoConfig as useSafeVideoConfig4, useVideoTheme as useVideoTheme7 } from "@lib/core";
import { interpolate as interpolate5, spring as spring4 } from "remotion";
import { jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
var PSEUDOCODE_KEYWORDS = /* @__PURE__ */ new Set([
  "algorithm",
  "input",
  "output",
  "function",
  "procedure",
  "begin",
  "end",
  "if",
  "then",
  "else",
  "elseif",
  "elif",
  "while",
  "for",
  "to",
  "downto",
  "step",
  "do",
  "repeat",
  "until",
  "return",
  "break",
  "continue",
  "and",
  "or",
  "not",
  "true",
  "false",
  "null",
  "nil",
  "in",
  "swap",
  "print",
  "read",
  "write"
]);
var splitInlineLatex = (raw) => {
  const segments = [];
  const regex = /\$([^$]+)\$/g;
  let lastIdx = 0;
  let match = regex.exec(raw);
  while (match !== null) {
    if (match.index > lastIdx) {
      segments.push({ type: "text", content: raw.slice(lastIdx, match.index) });
    }
    segments.push({ type: "latex", content: match[1] });
    lastIdx = match.index + match[0].length;
    match = regex.exec(raw);
  }
  if (lastIdx < raw.length) {
    segments.push({ type: "text", content: raw.slice(lastIdx) });
  }
  return segments;
};
var inferIndentLevel = (rawText) => {
  let spaces = 0;
  for (let i = 0; i < rawText.length; i += 1) {
    if (rawText[i] === " ") spaces += 1;
    else if (rawText[i] === "	") spaces += 2;
    else break;
  }
  return Math.floor(spaces / 2);
};
var colorWithAlpha3 = (hexOrCss, alpha, fallback) => {
  const hex = hexOrCss.trim().replace("#", "");
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};
var PseudocodeBlock = ({
  title = "Thu\u1EADt to\xE1n",
  algorithmNumber = "Thu\u1EADt to\xE1n",
  inputLatex,
  outputLatex,
  lines,
  focusRange,
  prevFocusRange,
  steps,
  delayFrames = 0,
  revealPerStepFrames = 0,
  dimOpacity = 0.36,
  width = 1040,
  fontSize = 22,
  lineHeight = 46,
  showLineNumbers = true,
  showIndentGuides = true,
  accentColor,
  style
}) => {
  const theme = useVideoTheme7();
  const baseAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame6();
  const { fps } = useSafeVideoConfig4();
  const normalizedLines = lines.map((item) => {
    if (typeof item === "string") {
      return {
        trimmed: item.trimStart(),
        indent: inferIndentLevel(item)
      };
    }
    return {
      trimmed: item.text.trimStart(),
      indent: item.indent ?? inferIndentLevel(item.text),
      commentLatex: item.commentLatex
    };
  });
  const paddingTop = 16;
  const paddingBottom = 18;
  const indentStepPx = 28;
  let hasFocus = Boolean(focusRange || steps && steps.length > 0);
  let targetRange = focusRange ?? [1, 1];
  let sourceRange = prevFocusRange ?? targetRange;
  let activeAccent = baseAccent;
  let progress = 1;
  if (steps && steps.length > 0) {
    hasFocus = true;
    const sorted = [...steps].sort((a, b) => a.startFrame - b.startFrame);
    let activeIdx = 0;
    for (let i = 0; i < sorted.length; i += 1) {
      if (frame >= sorted[i].startFrame) {
        activeIdx = i;
      }
    }
    const curr = sorted[activeIdx];
    const prev = activeIdx > 0 ? sorted[activeIdx - 1] : curr;
    targetRange = curr.range;
    sourceRange = prev.range;
    activeAccent = curr.color ?? baseAccent;
    if (activeIdx > 0) {
      progress = spring4({
        frame: Math.max(0, frame - curr.startFrame),
        fps,
        config: { damping: 20, stiffness: 130 }
      });
    }
  } else if (focusRange && prevFocusRange) {
    progress = spring4({
      frame: Math.max(0, frame - delayFrames),
      fps,
      config: { damping: 20, stiffness: 130 }
    });
  }
  const currentStart = interpolate5(progress, [0, 1], [sourceRange[0], targetRange[0]]);
  const currentEnd = interpolate5(progress, [0, 1], [sourceRange[1], targetRange[1]]);
  const barTop = paddingTop + (currentStart - 1) * lineHeight;
  const barHeight = Math.max(lineHeight, (currentEnd - currentStart + 1) * lineHeight);
  const barBg = activeAccent === theme.colors.accent ? theme.colors.accentSoft : colorWithAlpha3(activeAccent, 0.22, theme.colors.accentSoft);
  const visibleCount = revealPerStepFrames > 0 ? frame < delayFrames ? 0 : Math.min(
    normalizedLines.length,
    Math.floor((frame - delayFrames) / Math.max(1, revealPerStepFrames)) + 1
  ) : normalizedLines.length;
  const renderInlineContent = (raw, textColor) => {
    const segments = splitInlineLatex(raw);
    return segments.map((seg, sIdx) => {
      if (seg.type === "latex") {
        return /* @__PURE__ */ jsx8("span", { style: { display: "inline-flex", alignItems: "center" }, children: /* @__PURE__ */ jsx8(Latex2, { latex: seg.content, fontSize, color: textColor }) }, `ltx-${sIdx}`);
      }
      const parts = seg.content.split(/(\b[A-Za-z]+\b)/g);
      return /* @__PURE__ */ jsx8("span", { style: { whiteSpace: "pre" }, children: parts.map((part, pIdx) => {
        const isKw = PSEUDOCODE_KEYWORDS.has(part.toLowerCase());
        if (isKw) {
          return /* @__PURE__ */ jsx8(
            "span",
            {
              style: { fontWeight: 700, color: activeAccent, letterSpacing: "0.01em" },
              children: part
            },
            `kw-${pIdx}`
          );
        }
        return /* @__PURE__ */ jsx8("span", { style: { color: textColor }, children: part }, `pl-${pIdx}`);
      }) }, `txt-${sIdx}`);
    });
  };
  const renderRichMeta = (value) => {
    if (value.includes("$")) {
      return /* @__PURE__ */ jsx8("span", { style: { display: "inline-flex", alignItems: "center", flexWrap: "wrap", gap: 4 }, children: renderInlineContent(value, theme.colors.textPrimary) });
    }
    return /* @__PURE__ */ jsx8(Latex2, { latex: value, fontSize: fontSize - 2, color: theme.colors.textPrimary });
  };
  return /* @__PURE__ */ jsxs7(
    "div",
    {
      style: {
        width,
        maxWidth: "100%",
        backgroundColor: theme.colors.surfaceCode,
        borderTop: `2.5px solid ${theme.colors.textSecondary}`,
        borderBottom: `2.5px solid ${theme.colors.textSecondary}`,
        borderLeft: `1px solid ${theme.colors.border}`,
        borderRight: `1px solid ${theme.colors.border}`,
        borderRadius: 10,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs7(
          "div",
          {
            style: {
              padding: "14px 24px",
              backgroundColor: theme.colors.surfaceCodeHeader,
              borderBottom: `1.5px solid ${theme.colors.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 6
            },
            children: [
              /* @__PURE__ */ jsxs7("div", { style: { display: "flex", flexDirection: "row", alignItems: "baseline", gap: 10 }, children: [
                /* @__PURE__ */ jsxs7(
                  "span",
                  {
                    style: {
                      fontSize: fontSize + 1,
                      fontWeight: 700,
                      color: activeAccent
                    },
                    children: [
                      algorithmNumber,
                      ":"
                    ]
                  }
                ),
                /* @__PURE__ */ jsx8(
                  "span",
                  {
                    style: {
                      fontSize: fontSize + 1,
                      fontWeight: 600,
                      color: theme.colors.textPrimary
                    },
                    children: title
                  }
                )
              ] }),
              (inputLatex || outputLatex) && /* @__PURE__ */ jsxs7(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    paddingTop: 4,
                    borderTop: `1px solid ${theme.colors.borderSubtle}`,
                    fontSize: fontSize - 2
                  },
                  children: [
                    inputLatex && /* @__PURE__ */ jsxs7("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }, children: [
                      /* @__PURE__ */ jsx8("span", { style: { fontWeight: 700, color: theme.colors.textSecondary, minWidth: 74 }, children: "Input:" }),
                      renderRichMeta(inputLatex)
                    ] }),
                    outputLatex && /* @__PURE__ */ jsxs7("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }, children: [
                      /* @__PURE__ */ jsx8("span", { style: { fontWeight: 700, color: theme.colors.textSecondary, minWidth: 74 }, children: "Output:" }),
                      renderRichMeta(outputLatex)
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxs7(
          "div",
          {
            style: {
              position: "relative",
              paddingTop,
              paddingBottom,
              paddingLeft: 20,
              paddingRight: 24,
              fontSize,
              lineHeight: `${lineHeight}px`
            },
            children: [
              hasFocus && /* @__PURE__ */ jsx8(
                "div",
                {
                  style: {
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: barTop,
                    height: barHeight,
                    backgroundColor: barBg,
                    borderLeft: `4px solid ${activeAccent}`,
                    pointerEvents: "none"
                  }
                }
              ),
              normalizedLines.map((line, idx) => {
                const lineNum = idx + 1;
                const isLineRevealed = idx < visibleCount;
                const inTarget = !hasFocus || lineNum >= targetRange[0] && lineNum <= targetRange[1];
                const inPrev = !hasFocus || lineNum >= sourceRange[0] && lineNum <= sourceRange[1];
                const focusOpacity = hasFocus ? interpolate5(progress, [0, 1], [inPrev ? 1 : dimOpacity, inTarget ? 1 : dimOpacity]) : 1;
                const opacity = isLineRevealed ? focusOpacity : 0;
                return /* @__PURE__ */ jsxs7(
                  "div",
                  {
                    style: {
                      position: "relative",
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      height: lineHeight,
                      opacity
                    },
                    children: [
                      /* @__PURE__ */ jsxs7(
                        "div",
                        {
                          style: {
                            position: "relative",
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            height: lineHeight,
                            flex: 1,
                            minWidth: 0
                          },
                          children: [
                            showLineNumbers && /* @__PURE__ */ jsx8(
                              "span",
                              {
                                style: {
                                  minWidth: 36,
                                  marginRight: 18,
                                  textAlign: "right",
                                  fontSize: Math.max(15, fontSize - 4),
                                  fontFamily: theme.typography.monoFamily,
                                  color: hasFocus && inTarget ? activeAccent : theme.colors.textMuted,
                                  fontVariantNumeric: "tabular-nums",
                                  userSelect: "none",
                                  flexShrink: 0
                                },
                                children: lineNum
                              }
                            ),
                            /* @__PURE__ */ jsxs7(
                              "div",
                              {
                                style: {
                                  position: "relative",
                                  display: "flex",
                                  flexDirection: "row",
                                  alignItems: "center",
                                  height: lineHeight,
                                  paddingLeft: line.indent * indentStepPx
                                },
                                children: [
                                  showIndentGuides && line.indent > 0 && Array.from({ length: line.indent }, (_, gIdx) => /* @__PURE__ */ jsx8(
                                    "span",
                                    {
                                      "aria-hidden": "true",
                                      style: {
                                        position: "absolute",
                                        left: gIdx * indentStepPx + 8,
                                        top: 0,
                                        bottom: 0,
                                        width: 1.5,
                                        backgroundColor: theme.colors.borderSubtle,
                                        pointerEvents: "none"
                                      }
                                    },
                                    `pg-${gIdx}`
                                  )),
                                  /* @__PURE__ */ jsx8(
                                    "span",
                                    {
                                      style: {
                                        display: "inline-flex",
                                        flexDirection: "row",
                                        alignItems: "center"
                                      },
                                      children: renderInlineContent(line.trimmed, theme.colors.textPrimary)
                                    }
                                  )
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      line.commentLatex && /* @__PURE__ */ jsxs7(
                        "span",
                        {
                          style: {
                            marginLeft: 18,
                            fontSize: Math.max(15, fontSize - 3),
                            color: theme.colors.textMuted,
                            display: "inline-flex",
                            alignItems: "center",
                            flexShrink: 0
                          },
                          children: [
                            /* @__PURE__ */ jsx8("span", { style: { marginRight: 6 }, children: "//" }),
                            renderRichMeta(line.commentLatex)
                          ]
                        }
                      )
                    ]
                  },
                  `ps-${idx}`
                );
              })
            ]
          }
        )
      ]
    }
  );
};

// src/libs/code/ExecutionWatchPanel.tsx
import { Latex as Latex3, useSafeFrame as useSafeFrame7, useSafeVideoConfig as useSafeVideoConfig5, useVideoTheme as useVideoTheme8 } from "@lib/core";
import { interpolate as interpolate6, spring as spring5 } from "remotion";
import { jsx as jsx9, jsxs as jsxs8 } from "react/jsx-runtime";
var colorWithAlpha4 = (hexOrCss, alpha, fallback) => {
  const hex = hexOrCss.trim().replace("#", "");
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};
var formatValue = (val) => {
  if (val === null) return "None";
  if (typeof val === "string") return val;
  return String(val);
};
var ExecutionWatchPanel = ({
  title = "Execution State",
  snapshots,
  variables,
  arrayState,
  callStack,
  width = 580,
  accentColor,
  style
}) => {
  const theme = useVideoTheme8();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame7();
  const { fps } = useSafeVideoConfig5();
  let activeSnapshot;
  let prevSnapshot;
  let stepProgress = 1;
  if (snapshots && snapshots.length > 0) {
    const sorted = [...snapshots].sort((a, b) => a.startFrame - b.startFrame);
    let activeIdx = 0;
    for (let i = 0; i < sorted.length; i += 1) {
      if (frame >= sorted[i].startFrame) {
        activeIdx = i;
      }
    }
    activeSnapshot = sorted[activeIdx];
    prevSnapshot = activeIdx > 0 ? sorted[activeIdx - 1] : void 0;
    if (activeIdx > 0) {
      stepProgress = spring5({
        frame: Math.max(0, frame - activeSnapshot.startFrame),
        fps,
        config: { damping: 20, stiffness: 150 }
      });
    }
  }
  const resolvedVars = activeSnapshot?.variables ?? variables;
  const resolvedArray = activeSnapshot?.arrayState ?? arrayState;
  const resolvedStack = activeSnapshot?.callStack ?? callStack;
  const prevVarsMap = new Map(
    (prevSnapshot?.variables ?? []).map((v) => [v.name, v])
  );
  const prevPointersMap = new Map(
    (prevSnapshot?.arrayState?.pointers ?? []).map((p) => [p.name, p.index])
  );
  const cellWidth = 56;
  const cellGap = 8;
  const accentGlowBg = colorWithAlpha4(
    resolvedAccent,
    theme.mode === "light" ? 0.14 : 0.2,
    theme.colors.accentSoft
  );
  const successGlowBg = colorWithAlpha4(
    theme.colors.success,
    theme.mode === "light" ? 0.14 : 0.18,
    "rgba(52, 211, 153, 0.18)"
  );
  const warningGlowBg = colorWithAlpha4(
    theme.colors.warning,
    theme.mode === "light" ? 0.16 : 0.2,
    "rgba(251, 191, 36, 0.2)"
  );
  return /* @__PURE__ */ jsxs8(
    "div",
    {
      role: "region",
      "aria-label": "Execution memory and call stack watch panel",
      style: {
        width,
        maxWidth: "100%",
        backgroundColor: theme.colors.surfaceCode,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs8(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 20px",
              backgroundColor: theme.colors.surfaceCodeHeader,
              borderBottom: `1px solid ${theme.colors.borderSubtle}`
            },
            children: [
              /* @__PURE__ */ jsxs8("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }, children: [
                /* @__PURE__ */ jsx9(
                  "span",
                  {
                    style: {
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      backgroundColor: resolvedAccent
                    }
                  }
                ),
                /* @__PURE__ */ jsx9("span", { style: { fontSize: 17, fontWeight: 700, color: theme.colors.textPrimary }, children: title })
              ] }),
              /* @__PURE__ */ jsxs8("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 8 }, children: [
                activeSnapshot?.line !== void 0 && /* @__PURE__ */ jsxs8(
                  "span",
                  {
                    style: {
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: theme.typography.monoFamily,
                      padding: "2px 8px",
                      borderRadius: 6,
                      backgroundColor: accentGlowBg,
                      color: resolvedAccent
                    },
                    children: [
                      "Line ",
                      activeSnapshot.line
                    ]
                  }
                ),
                activeSnapshot?.label && /* @__PURE__ */ jsx9("span", { style: { fontSize: 14, color: theme.colors.textSecondary, fontWeight: 500 }, children: activeSnapshot.label })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxs8("div", { style: { padding: "18px 20px", display: "flex", flexDirection: "column", gap: 18 }, children: [
          resolvedVars && resolvedVars.length > 0 && /* @__PURE__ */ jsxs8("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
            /* @__PURE__ */ jsx9(
              "span",
              {
                style: {
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: theme.colors.textMuted
                },
                children: "Variables"
              }
            ),
            /* @__PURE__ */ jsx9(
              "div",
              {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: 10
                },
                children: resolvedVars.map((v) => {
                  const prevVar = prevVarsMap.get(v.name);
                  const isChanged = v.changed ?? (prevVar !== void 0 && formatValue(prevVar.value) !== formatValue(v.value));
                  const pulseOpacity = isChanged ? interpolate6(stepProgress, [0, 0.4, 1], [0.55, 1, 0.9]) : 1;
                  return /* @__PURE__ */ jsxs8(
                    "div",
                    {
                      style: {
                        padding: "10px 12px",
                        borderRadius: 10,
                        backgroundColor: isChanged ? warningGlowBg : theme.colors.surface,
                        border: `1.5px solid ${isChanged ? theme.colors.warning : theme.colors.borderSubtle}`,
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        opacity: pulseOpacity
                      },
                      children: [
                        /* @__PURE__ */ jsxs8("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                          v.latexName ? /* @__PURE__ */ jsx9(
                            Latex3,
                            {
                              latex: v.latexName,
                              fontSize: 17,
                              color: theme.colors.textSecondary
                            }
                          ) : /* @__PURE__ */ jsx9(
                            "span",
                            {
                              style: {
                                fontFamily: theme.typography.monoFamily,
                                fontSize: 16,
                                fontWeight: 600,
                                color: theme.colors.textSecondary
                              },
                              children: v.name
                            }
                          ),
                          v.type && /* @__PURE__ */ jsx9(
                            "span",
                            {
                              style: {
                                fontSize: 12,
                                fontFamily: theme.typography.monoFamily,
                                color: theme.colors.textMuted
                              },
                              children: v.type
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsx9(
                          "span",
                          {
                            style: {
                              fontFamily: theme.typography.monoFamily,
                              fontSize: 19,
                              fontWeight: 700,
                              color: isChanged ? theme.colors.warning : theme.colors.textPrimary,
                              fontVariantNumeric: "tabular-nums"
                            },
                            children: formatValue(v.value)
                          }
                        )
                      ]
                    },
                    v.name
                  );
                })
              }
            )
          ] }),
          resolvedArray && resolvedArray.values.length > 0 && /* @__PURE__ */ jsxs8("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
            /* @__PURE__ */ jsx9(
              "span",
              {
                style: {
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: theme.colors.textMuted
                },
                children: resolvedArray.name ? `Array: ${resolvedArray.name}` : "Array"
              }
            ),
            /* @__PURE__ */ jsxs8(
              "div",
              {
                style: {
                  position: "relative",
                  paddingTop: resolvedArray.pointers && resolvedArray.pointers.length > 0 ? 34 : 4,
                  paddingBottom: 24
                },
                children: [
                  resolvedArray.pointers && resolvedArray.pointers.map((ptr, pIdx) => {
                    const prevIdx = prevPointersMap.get(ptr.name) ?? ptr.index;
                    const interpIdx = interpolate6(stepProgress, [0, 1], [prevIdx, ptr.index]);
                    const ptrColor = ptr.color ?? resolvedAccent;
                    const centerX = interpIdx * (cellWidth + cellGap) + cellWidth / 2;
                    const overlappingBefore = (resolvedArray.pointers ?? []).slice(0, pIdx).filter((other) => other.index === ptr.index).length;
                    const topY = Math.max(0, 4 - overlappingBefore * 16);
                    return /* @__PURE__ */ jsxs8(
                      "div",
                      {
                        style: {
                          position: "absolute",
                          left: centerX,
                          top: topY,
                          transform: "translateX(-50%)",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          pointerEvents: "none",
                          zIndex: 2 + pIdx
                        },
                        children: [
                          /* @__PURE__ */ jsx9(
                            "span",
                            {
                              style: {
                                padding: "1px 7px",
                                borderRadius: 5,
                                backgroundColor: ptrColor,
                                color: theme.colors.textOnAccent,
                                fontFamily: theme.typography.monoFamily,
                                fontSize: 13,
                                fontWeight: 700,
                                lineHeight: "18px"
                              },
                              children: ptr.name
                            }
                          ),
                          /* @__PURE__ */ jsx9("svg", { width: 10, height: 8, viewBox: "0 0 10 8", "aria-hidden": "true", children: /* @__PURE__ */ jsx9("polygon", { points: "5,8 0,0 10,0", fill: ptrColor }) })
                        ]
                      },
                      `ptr-${ptr.name}`
                    );
                  }),
                  /* @__PURE__ */ jsx9("div", { style: { display: "flex", flexDirection: "row", gap: cellGap }, children: resolvedArray.values.map((val, idx) => {
                    const isHighlighted = (resolvedArray.highlightedIndices ?? []).includes(idx);
                    const isSorted = (resolvedArray.sortedIndices ?? []).includes(idx);
                    const bg = isSorted ? successGlowBg : isHighlighted ? accentGlowBg : theme.colors.surface;
                    const borderColor = isSorted ? theme.colors.success : isHighlighted ? resolvedAccent : theme.colors.border;
                    return /* @__PURE__ */ jsxs8(
                      "div",
                      {
                        style: {
                          position: "relative",
                          width: cellWidth,
                          height: 48,
                          borderRadius: 8,
                          backgroundColor: bg,
                          border: `1.5px solid ${borderColor}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: theme.typography.monoFamily,
                          fontSize: 19,
                          fontWeight: 700,
                          color: theme.colors.textPrimary,
                          fontVariantNumeric: "tabular-nums",
                          boxSizing: "border-box",
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ jsx9("span", { children: String(val) }),
                          /* @__PURE__ */ jsxs8(
                            "span",
                            {
                              style: {
                                position: "absolute",
                                bottom: -21,
                                fontSize: 12,
                                fontWeight: 500,
                                color: theme.colors.textMuted
                              },
                              children: [
                                "[",
                                idx,
                                "]"
                              ]
                            }
                          )
                        ]
                      },
                      `cell-${idx}`
                    );
                  }) })
                ]
              }
            )
          ] }),
          resolvedStack && resolvedStack.length > 0 && /* @__PURE__ */ jsxs8("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
            /* @__PURE__ */ jsx9(
              "span",
              {
                style: {
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: theme.colors.textMuted
                },
                children: "Call Stack"
              }
            ),
            /* @__PURE__ */ jsx9("div", { style: { display: "flex", flexDirection: "column-reverse", gap: 7 }, children: resolvedStack.map((sf, sIdx) => {
              const isTop = sIdx === resolvedStack.length - 1;
              const frameState = sf.state ?? (isTop ? "active" : "waiting");
              const isReturning = frameState === "returning";
              const frameBorder = isReturning ? theme.colors.success : frameState === "active" ? resolvedAccent : theme.colors.borderSubtle;
              const frameBg = isReturning ? successGlowBg : frameState === "active" ? accentGlowBg : theme.colors.surface;
              const slideY = isTop && prevSnapshot ? interpolate6(stepProgress, [0, 1], [8, 0]) : 0;
              return /* @__PURE__ */ jsxs8(
                "div",
                {
                  style: {
                    padding: "9px 14px",
                    borderRadius: 8,
                    backgroundColor: frameBg,
                    border: `1.5px solid ${frameBorder}`,
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: theme.typography.monoFamily,
                    fontSize: 16,
                    transform: `translateY(${slideY}px)`,
                    opacity: frameState === "waiting" ? 0.72 : 1
                  },
                  children: [
                    /* @__PURE__ */ jsxs8(
                      "span",
                      {
                        style: {
                          color: theme.colors.textPrimary,
                          fontWeight: frameState === "waiting" ? 500 : 700
                        },
                        children: [
                          sf.fn,
                          "(",
                          sf.args ?? "",
                          ")"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsx9(
                      "span",
                      {
                        style: {
                          fontSize: 13,
                          fontWeight: 700,
                          color: isReturning ? theme.colors.success : frameState === "active" ? resolvedAccent : theme.colors.textMuted
                        },
                        children: isReturning && sf.returnValue !== void 0 ? `=> ${String(sf.returnValue)}` : frameState
                      }
                    )
                  ]
                },
                sf.id ?? `${sf.fn}-${sf.args ?? ""}-${sIdx}`
              );
            }) })
          ] })
        ] })
      ]
    }
  );
};

// src/libs/code/FileTreeExplorer.tsx
import { useSafeFrame as useSafeFrame8, useSafeVideoConfig as useSafeVideoConfig6, useVideoTheme as useVideoTheme9 } from "@lib/core";
import { interpolate as interpolate7, spring as spring6 } from "remotion";
import { Fragment as Fragment2, jsx as jsx10, jsxs as jsxs9 } from "react/jsx-runtime";
var colorWithAlpha5 = (hexOrCss, alpha, fallback) => {
  const hex = hexOrCss.trim().replace("#", "");
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};
var getFileColor = (filename, colors) => {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".py")) return colors.accent;
  if (lower.endsWith(".html") || lower.endsWith(".htm")) return colors.danger;
  if (lower.endsWith(".css") || lower.endsWith(".scss")) return colors.accent;
  if (lower.endsWith(".js") || lower.endsWith(".jsx") || lower.endsWith(".json")) return colors.warning;
  if (lower.endsWith(".ts") || lower.endsWith(".tsx")) return colors.accent;
  if (lower.endsWith(".sql")) return colors.success;
  if (lower.endsWith(".cpp") || lower.endsWith(".hpp") || lower.endsWith(".h")) return colors.accent;
  return colors.textMuted;
};
var flattenNodes = (nodes, frame, delayFrames, staggerFrames, parentPath = "", depth = 0, counter = { idx: 0 }, parentAppearFrame = delayFrames) => {
  const result = [];
  for (const node of nodes) {
    const fullPath = node.path ?? (parentPath ? `${parentPath}/${node.name}` : node.name);
    const isExpanded = node.kind === "folder" ? node.expandAtFrame !== void 0 ? frame >= node.expandAtFrame : node.expanded ?? true : false;
    const appearFrame = Math.max(parentAppearFrame, delayFrames + counter.idx * staggerFrames);
    counter.idx += 1;
    result.push({
      node,
      fullPath,
      depth,
      isExpanded,
      appearFrame
    });
    if (node.kind === "folder" && isExpanded && node.children && node.children.length > 0) {
      const childBaseFrame = node.expandAtFrame !== void 0 ? Math.max(appearFrame, node.expandAtFrame) : appearFrame;
      result.push(
        ...flattenNodes(
          node.children,
          frame,
          delayFrames,
          staggerFrames,
          fullPath,
          depth + 1,
          counter,
          childBaseFrame
        )
      );
    }
  }
  return result;
};
var FileTreeExplorer = ({
  title = "PROJECT EXPLORER",
  nodes,
  activePath,
  activeSteps,
  delayFrames = 0,
  staggerFrames = 3,
  width = 480,
  rowHeight = 40,
  fontSize = 18,
  showIndentGuides = true,
  accentColor,
  style
}) => {
  const theme = useVideoTheme9();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame8();
  const { fps } = useSafeVideoConfig6();
  const items = flattenNodes(nodes, frame, delayFrames, staggerFrames);
  let currentActivePath = activePath;
  let prevActivePath = activePath;
  let stepProgress = 1;
  if (activeSteps && activeSteps.length > 0) {
    const sorted = [...activeSteps].sort((a, b) => a.startFrame - b.startFrame);
    let activeIdx = 0;
    for (let i = 0; i < sorted.length; i += 1) {
      if (frame >= sorted[i].startFrame) {
        activeIdx = i;
      }
    }
    currentActivePath = sorted[activeIdx].path;
    prevActivePath = activeIdx > 0 ? sorted[activeIdx - 1].path : currentActivePath;
    if (activeIdx > 0) {
      stepProgress = spring6({
        frame: Math.max(0, frame - sorted[activeIdx].startFrame),
        fps,
        config: { damping: 20, stiffness: 150 }
      });
    }
  }
  const targetRowIdx = currentActivePath ? items.findIndex((it) => it.fullPath === currentActivePath) : -1;
  const prevRowIdx = prevActivePath ? items.findIndex((it) => it.fullPath === prevActivePath) : targetRowIdx;
  const activeBarRowIdx = targetRowIdx >= 0 ? interpolate7(
    stepProgress,
    [0, 1],
    [prevRowIdx >= 0 ? prevRowIdx : targetRowIdx, targetRowIdx]
  ) : -1;
  const paddingTop = 10;
  const paddingBottom = 12;
  const indentPx = 22;
  const activeRowBg = colorWithAlpha5(
    resolvedAccent,
    theme.mode === "light" ? 0.14 : 0.2,
    theme.colors.accentSoft
  );
  const getStatusMeta = (status, badge) => {
    if (!status && !badge) return null;
    if (status === "added") {
      return {
        label: badge ?? "A",
        color: theme.colors.success,
        bg: colorWithAlpha5(theme.colors.success, 0.18, "rgba(52, 211, 153, 0.18)")
      };
    }
    if (status === "modified") {
      return {
        label: badge ?? "M",
        color: theme.colors.warning,
        bg: colorWithAlpha5(theme.colors.warning, 0.18, "rgba(251, 191, 36, 0.18)")
      };
    }
    if (status === "deleted") {
      return {
        label: badge ?? "D",
        color: theme.colors.danger,
        bg: colorWithAlpha5(theme.colors.danger, 0.18, "rgba(248, 113, 113, 0.18)")
      };
    }
    return {
      label: badge ?? "ACTIVE",
      color: resolvedAccent,
      bg: activeRowBg
    };
  };
  return /* @__PURE__ */ jsxs9(
    "div",
    {
      role: "tree",
      "aria-label": "Project file tree explorer",
      style: {
        width,
        maxWidth: "100%",
        backgroundColor: theme.colors.surfaceCode,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs9(
          "div",
          {
            style: {
              padding: "12px 18px",
              backgroundColor: theme.colors.surfaceCodeHeader,
              borderBottom: `1px solid ${theme.colors.borderSubtle}`,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between"
            },
            children: [
              /* @__PURE__ */ jsxs9("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }, children: [
                /* @__PURE__ */ jsx10("svg", { width: 17, height: 17, viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx10(
                  "path",
                  {
                    d: "M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z",
                    fill: "none",
                    stroke: resolvedAccent,
                    strokeWidth: 2,
                    strokeLinejoin: "round"
                  }
                ) }),
                /* @__PURE__ */ jsx10(
                  "span",
                  {
                    style: {
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.07em",
                      color: theme.colors.textSecondary
                    },
                    children: title
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs9(
                "span",
                {
                  style: {
                    fontSize: 12,
                    fontFamily: theme.typography.monoFamily,
                    color: theme.colors.textMuted
                  },
                  children: [
                    items.length,
                    " items"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxs9(
          "div",
          {
            style: {
              position: "relative",
              paddingTop,
              paddingBottom
            },
            children: [
              activeBarRowIdx >= 0 && /* @__PURE__ */ jsx10(
                "div",
                {
                  style: {
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: paddingTop + activeBarRowIdx * rowHeight,
                    height: rowHeight,
                    backgroundColor: activeRowBg,
                    borderLeft: `4px solid ${resolvedAccent}`,
                    pointerEvents: "none"
                  }
                }
              ),
              items.map((item, idx) => {
                const { node, fullPath, depth, isExpanded, appearFrame } = item;
                const isActive = fullPath === currentActivePath || node.status === "active";
                const isDeleted = node.status === "deleted";
                const local = Math.max(0, frame - appearFrame);
                const itemOpacity = frame < appearFrame ? 0 : interpolate7(local, [0, 8], [0, isDeleted ? 0.65 : 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp"
                });
                const statusMeta = getStatusMeta(node.status, node.badge);
                const fileIconColor = getFileColor(node.name, theme.colors);
                return /* @__PURE__ */ jsxs9(
                  "div",
                  {
                    role: "treeitem",
                    "aria-selected": isActive,
                    "aria-expanded": node.kind === "folder" ? isExpanded : void 0,
                    style: {
                      position: "relative",
                      height: rowHeight,
                      paddingLeft: 16 + depth * indentPx,
                      paddingRight: 16,
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      opacity: itemOpacity,
                      boxSizing: "border-box"
                    },
                    children: [
                      showIndentGuides && depth > 0 && Array.from({ length: depth }, (_, gIdx) => /* @__PURE__ */ jsx10(
                        "span",
                        {
                          "aria-hidden": "true",
                          style: {
                            position: "absolute",
                            left: 16 + gIdx * indentPx + 7,
                            top: 0,
                            bottom: 0,
                            width: 1,
                            backgroundColor: theme.colors.borderSubtle,
                            pointerEvents: "none"
                          }
                        },
                        `ft-ig-${gIdx}`
                      )),
                      /* @__PURE__ */ jsxs9(
                        "div",
                        {
                          style: {
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 8,
                            minWidth: 0,
                            flex: 1
                          },
                          children: [
                            node.kind === "folder" ? /* @__PURE__ */ jsxs9(Fragment2, { children: [
                              /* @__PURE__ */ jsx10("svg", { width: 14, height: 14, viewBox: "0 0 16 16", "aria-hidden": "true", children: isExpanded ? /* @__PURE__ */ jsx10(
                                "polyline",
                                {
                                  points: "4 6 8 10 12 6",
                                  fill: "none",
                                  stroke: theme.colors.textMuted,
                                  strokeWidth: 2,
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round"
                                }
                              ) : /* @__PURE__ */ jsx10(
                                "polyline",
                                {
                                  points: "6 4 10 8 6 12",
                                  fill: "none",
                                  stroke: theme.colors.textMuted,
                                  strokeWidth: 2,
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round"
                                }
                              ) }),
                              /* @__PURE__ */ jsx10("svg", { width: 18, height: 18, viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx10(
                                "path",
                                {
                                  d: "M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z",
                                  fill: colorWithAlpha5(theme.colors.warning, 0.22, "rgba(251, 191, 36, 0.22)"),
                                  stroke: theme.colors.warning,
                                  strokeWidth: 1.8
                                }
                              ) })
                            ] }) : /* @__PURE__ */ jsxs9(Fragment2, { children: [
                              /* @__PURE__ */ jsx10("span", { style: { width: 14, flexShrink: 0 } }),
                              /* @__PURE__ */ jsxs9("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                                /* @__PURE__ */ jsx10(
                                  "path",
                                  {
                                    d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
                                    fill: "none",
                                    stroke: fileIconColor,
                                    strokeWidth: 2,
                                    strokeLinejoin: "round"
                                  }
                                ),
                                /* @__PURE__ */ jsx10(
                                  "polyline",
                                  {
                                    points: "14 2 14 8 20 8",
                                    fill: "none",
                                    stroke: fileIconColor,
                                    strokeWidth: 2,
                                    strokeLinejoin: "round"
                                  }
                                )
                              ] })
                            ] }),
                            /* @__PURE__ */ jsx10(
                              "span",
                              {
                                style: {
                                  fontFamily: theme.typography.monoFamily,
                                  fontSize,
                                  fontWeight: node.kind === "folder" || isActive ? 700 : 500,
                                  color: isActive ? theme.colors.textPrimary : isDeleted ? theme.colors.danger : theme.colors.textSecondary,
                                  textDecoration: isDeleted ? "line-through" : "none",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap"
                                },
                                children: node.name
                              }
                            ),
                            node.description && /* @__PURE__ */ jsxs9(
                              "span",
                              {
                                style: {
                                  fontSize: Math.max(13, fontSize - 4),
                                  color: theme.colors.textMuted,
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis"
                                },
                                children: [
                                  "\u2014 ",
                                  node.description
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxs9("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 8, flexShrink: 0 }, children: [
                        statusMeta && /* @__PURE__ */ jsx10(
                          "span",
                          {
                            style: {
                              fontSize: 12,
                              fontWeight: 700,
                              fontFamily: theme.typography.monoFamily,
                              color: statusMeta.color,
                              backgroundColor: statusMeta.bg,
                              padding: "1px 7px",
                              borderRadius: 5
                            },
                            children: statusMeta.label
                          }
                        ),
                        isActive && /* @__PURE__ */ jsx10("svg", { width: 16, height: 16, viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ jsx10(
                          "path",
                          {
                            d: "M13 8H4M8 4L4 8l4 4",
                            fill: "none",
                            stroke: resolvedAccent,
                            strokeWidth: 2.2,
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        ) })
                      ] })
                    ]
                  },
                  fullPath
                );
              })
            ]
          }
        )
      ]
    }
  );
};

// src/libs/code/NotebookCodeCell.tsx
import { ClipWipe as ClipWipe2, Fade as Fade3, Latex as Latex4, useSafeFrame as useSafeFrame9, useVideoTheme as useVideoTheme10 } from "@lib/core";
import { interpolate as interpolate8 } from "remotion";
import { jsx as jsx11, jsxs as jsxs10 } from "react/jsx-runtime";
var colorWithAlpha6 = (hexOrCss, alpha, fallback) => {
  const hex = hexOrCss.trim().replace("#", "");
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};
var getLeadingSpaces3 = (line, indentSize) => {
  let spaces = 0;
  for (let i = 0; i < line.length; i += 1) {
    if (line[i] === " ") spaces += 1;
    else if (line[i] === "	") spaces += indentSize;
    else break;
  }
  return spaces;
};
var NotebookCodeCell = ({
  executionCount = 1,
  title,
  language,
  filename = "notebook.py",
  code,
  outputText,
  outputLatex,
  outputTable,
  outputNode,
  executionTimeLabel,
  delayFrames = 0,
  codeRevealMode = "line",
  framesPerStep = 6,
  charsPerFrame = 2.4,
  outputDelayFrames,
  width = 1120,
  fontSize = 22,
  lineHeight = 36,
  showLineNumbers = true,
  showIndentGuides = true,
  indentSize = 4,
  tokenizeLine,
  accentColor,
  style
}) => {
  const theme = useVideoTheme10();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame9();
  const codeLines = Array.isArray(code) ? code : code.split("\n");
  const resolvedLang = language ?? inferCodeLanguage(filename);
  const resolvedTokenizer = tokenizeLine ?? getTokenizerForLanguage(resolvedLang);
  const safeIndentSize = Math.max(1, indentSize);
  const hasOutput = Boolean(outputText || outputLatex || outputTable || outputNode);
  const resolvedOutputDelay = outputDelayFrames ?? (codeRevealMode === "instant" ? delayFrames + 10 : codeRevealMode === "line" ? delayFrames + Math.min(48, codeLines.length * Math.max(1, framesPerStep)) + 6 : delayFrames + 44);
  const outputCompleted = frame >= resolvedOutputDelay + 12;
  const isBeforeDelay = frame < delayFrames;
  const localFrame = Math.max(0, frame - delayFrames);
  const visibleLineCount = isBeforeDelay ? 0 : codeRevealMode === "line" ? Math.min(codeLines.length, Math.floor(localFrame / Math.max(1, framesPerStep)) + 1) : codeLines.length;
  let remainingChars = isBeforeDelay ? 0 : Math.floor(localFrame * charsPerFrame);
  const outputLines = outputText === void 0 ? [] : Array.isArray(outputText) ? outputText : outputText.split("\n");
  const cellBg = theme.colors.surfaceCode;
  const headerBg = theme.colors.surfaceCodeHeader;
  const outBg = colorWithAlpha6(
    theme.colors.surface,
    theme.mode === "light" ? 0.92 : 0.72,
    theme.colors.surface
  );
  return /* @__PURE__ */ jsxs10(
    "div",
    {
      role: "region",
      "aria-label": "Interactive notebook code and output cell",
      style: {
        width,
        maxWidth: "100%",
        backgroundColor: cellBg,
        border: `1px solid ${theme.colors.border}`,
        borderLeft: `4px solid ${resolvedAccent}`,
        borderRadius: 12,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs10(
          "div",
          {
            style: {
              padding: "10px 20px",
              backgroundColor: headerBg,
              borderBottom: `1px solid ${theme.colors.borderSubtle}`,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12
            },
            children: [
              /* @__PURE__ */ jsxs10("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }, children: [
                /* @__PURE__ */ jsxs10(
                  "span",
                  {
                    style: {
                      fontFamily: theme.typography.monoFamily,
                      fontSize: 14,
                      fontWeight: 700,
                      color: resolvedAccent
                    },
                    children: [
                      "In [",
                      executionCount,
                      "]:"
                    ]
                  }
                ),
                title && /* @__PURE__ */ jsx11("span", { style: { fontSize: 16, fontWeight: 600, color: theme.colors.textSecondary }, children: title })
              ] }),
              /* @__PURE__ */ jsxs10("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }, children: [
                hasOutput && /* @__PURE__ */ jsxs10(
                  "span",
                  {
                    style: {
                      display: "inline-flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 13,
                      fontWeight: 600,
                      color: outputCompleted ? theme.colors.success : theme.colors.textMuted
                    },
                    children: [
                      /* @__PURE__ */ jsx11("svg", { width: 14, height: 14, viewBox: "0 0 16 16", "aria-hidden": "true", children: outputCompleted ? /* @__PURE__ */ jsx11(
                        "polyline",
                        {
                          points: "3.5 8.5 6.5 11.5 12.5 4.5",
                          fill: "none",
                          stroke: theme.colors.success,
                          strokeWidth: 2.2,
                          strokeLinecap: "round",
                          strokeLinejoin: "round"
                        }
                      ) : /* @__PURE__ */ jsx11("polygon", { points: "4,3 13,8 4,13", fill: resolvedAccent }) }),
                      /* @__PURE__ */ jsx11("span", { children: executionTimeLabel ?? (outputCompleted ? "Executed" : "Running") })
                    ]
                  }
                ),
                /* @__PURE__ */ jsx11(
                  "span",
                  {
                    style: {
                      fontSize: 13,
                      fontFamily: theme.typography.monoFamily,
                      color: theme.colors.textMuted,
                      textTransform: "uppercase"
                    },
                    children: resolvedLang
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsx11(
          "div",
          {
            style: {
              padding: "16px 20px",
              fontFamily: theme.typography.monoFamily,
              fontSize,
              lineHeight: `${lineHeight}px`
            },
            children: codeLines.map((line, idx) => {
              let displayLen = 0;
              if (!isBeforeDelay) {
                if (codeRevealMode === "instant") {
                  displayLen = line.length;
                } else if (codeRevealMode === "line") {
                  if (idx < visibleLineCount) displayLen = line.length;
                } else if (remainingChars > 0) {
                  if (remainingChars >= line.length) {
                    displayLen = line.length;
                    remainingChars -= line.length + 1;
                  } else {
                    displayLen = remainingChars;
                    remainingChars = 0;
                  }
                }
              }
              const fullTokens = resolvedTokenizer(line, theme.mode);
              const tokens = codeRevealMode === "typewriter" ? sliceTokensToLength(fullTokens, displayLen) : !isBeforeDelay && (codeRevealMode === "instant" || idx < visibleLineCount) ? fullTokens : [];
              const lineVisible = !isBeforeDelay && (codeRevealMode === "instant" ? true : codeRevealMode === "line" ? idx < visibleLineCount : displayLen > 0 || idx === 0 && remainingChars === 0);
              const indentLevels = showIndentGuides && line.trim().length > 0 ? Math.floor(getLeadingSpaces3(line, safeIndentSize) / safeIndentSize) : 0;
              return /* @__PURE__ */ jsxs10(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    height: lineHeight,
                    whiteSpace: "pre",
                    opacity: lineVisible ? 1 : 0
                  },
                  children: [
                    showLineNumbers && /* @__PURE__ */ jsx11(
                      "span",
                      {
                        style: {
                          minWidth: 34,
                          marginRight: 18,
                          textAlign: "right",
                          color: theme.colors.textMuted,
                          fontVariantNumeric: "tabular-nums",
                          userSelect: "none"
                        },
                        children: idx + 1
                      }
                    ),
                    /* @__PURE__ */ jsxs10("span", { style: { position: "relative", display: "inline-block" }, children: [
                      indentLevels > 0 && Array.from({ length: indentLevels }, (_, gIdx) => /* @__PURE__ */ jsx11(
                        "span",
                        {
                          "aria-hidden": "true",
                          style: {
                            position: "absolute",
                            left: `${gIdx * safeIndentSize}ch`,
                            top: 0,
                            bottom: 0,
                            width: 1,
                            backgroundColor: theme.colors.borderSubtle,
                            pointerEvents: "none"
                          }
                        },
                        `nb-ig-${gIdx}`
                      )),
                      tokens.map((tok, tIdx) => /* @__PURE__ */ jsx11("span", { style: { color: tok.color }, children: tok.text }, `nb-tok-${tIdx}`))
                    ] })
                  ]
                },
                `nb-in-${idx}`
              );
            })
          }
        ),
        hasOutput && /* @__PURE__ */ jsx11(Fade3, { delayFrames: resolvedOutputDelay, inFrames: 12, children: /* @__PURE__ */ jsx11(ClipWipe2, { direction: "ttb", delayFrames: resolvedOutputDelay, durationFrames: 18, children: /* @__PURE__ */ jsxs10(
          "div",
          {
            style: {
              borderTop: `1px solid ${theme.colors.borderSubtle}`,
              backgroundColor: outBg,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 14
            },
            children: [
              /* @__PURE__ */ jsx11(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between"
                  },
                  children: /* @__PURE__ */ jsxs10(
                    "span",
                    {
                      style: {
                        fontFamily: theme.typography.monoFamily,
                        fontSize: 14,
                        fontWeight: 700,
                        color: theme.colors.warning
                      },
                      children: [
                        "Out [",
                        executionCount,
                        "]:"
                      ]
                    }
                  )
                }
              ),
              outputLines.length > 0 && /* @__PURE__ */ jsx11(
                "div",
                {
                  style: {
                    fontFamily: theme.typography.monoFamily,
                    fontSize: Math.max(16, fontSize - 2),
                    lineHeight: `${Math.max(28, lineHeight - 6)}px`,
                    color: theme.colors.textPrimary,
                    whiteSpace: "pre",
                    padding: "10px 14px",
                    borderRadius: 8,
                    backgroundColor: theme.colors.surfaceCode,
                    border: `1px solid ${theme.colors.borderSubtle}`
                  },
                  children: outputLines.map((outLine, oIdx) => {
                    const lineReveal = interpolate8(
                      frame - (resolvedOutputDelay + oIdx * 3),
                      [0, 8],
                      [0, 1],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                    );
                    return /* @__PURE__ */ jsx11("div", { style: { opacity: lineReveal }, children: outLine }, `nb-out-${oIdx}`);
                  })
                }
              ),
              outputLatex && /* @__PURE__ */ jsx11(
                "div",
                {
                  style: {
                    padding: "14px 18px",
                    borderRadius: 8,
                    backgroundColor: theme.colors.surfaceCode,
                    border: `1px solid ${theme.colors.borderSubtle}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  },
                  children: /* @__PURE__ */ jsx11(
                    Latex4,
                    {
                      latex: outputLatex,
                      displayMode: true,
                      fontSize: fontSize + 4,
                      color: theme.colors.textPrimary
                    }
                  )
                }
              ),
              outputTable && outputTable.columns.length > 0 && /* @__PURE__ */ jsx11(
                "div",
                {
                  style: {
                    borderRadius: 8,
                    border: `1px solid ${theme.colors.borderSubtle}`,
                    overflow: "hidden",
                    backgroundColor: theme.colors.surfaceCode
                  },
                  children: /* @__PURE__ */ jsxs10(
                    "table",
                    {
                      style: {
                        width: "100%",
                        borderCollapse: "collapse",
                        fontFamily: theme.typography.monoFamily,
                        fontSize: Math.max(14, fontSize - 4)
                      },
                      children: [
                        /* @__PURE__ */ jsx11("thead", { children: /* @__PURE__ */ jsx11("tr", { style: { backgroundColor: theme.colors.surfaceCodeHeader }, children: outputTable.columns.map((col, cIdx) => /* @__PURE__ */ jsx11(
                          "th",
                          {
                            style: {
                              padding: "9px 14px",
                              textAlign: "left",
                              fontWeight: 700,
                              color: theme.colors.textSecondary,
                              borderBottom: `1px solid ${theme.colors.border}`
                            },
                            children: col
                          },
                          `th-${cIdx}`
                        )) }) }),
                        /* @__PURE__ */ jsx11("tbody", { children: outputTable.rows.map((row, rIdx) => /* @__PURE__ */ jsx11(
                          "tr",
                          {
                            style: {
                              borderBottom: rIdx < outputTable.rows.length - 1 ? `1px solid ${theme.colors.borderSubtle}` : "none"
                            },
                            children: row.map((cell, cIdx) => /* @__PURE__ */ jsx11(
                              "td",
                              {
                                style: {
                                  padding: "8px 14px",
                                  color: theme.colors.textPrimary,
                                  fontVariantNumeric: "tabular-nums"
                                },
                                children: String(cell)
                              },
                              `td-${rIdx}-${cIdx}`
                            ))
                          },
                          `tr-${rIdx}`
                        )) })
                      ]
                    }
                  )
                }
              ),
              outputNode && /* @__PURE__ */ jsx11("div", { children: outputNode })
            ]
          }
        ) }) })
      ]
    }
  );
};

// src/libs/code/CodeStepPlayer.tsx
import { useSafeFrame as useSafeFrame10, useSafeVideoConfig as useSafeVideoConfig7, useVideoTheme as useVideoTheme11 } from "@lib/core";
import { interpolate as interpolate9, spring as spring7 } from "remotion";
import { jsx as jsx12, jsxs as jsxs11 } from "react/jsx-runtime";
var CodeStepPlayer = ({
  filename = "main.py",
  languageLabel,
  language,
  tabs,
  activeTabId,
  lines,
  walkthroughSteps,
  terminalLines,
  terminalTitle = "Terminal Output",
  watchTitle = "Execution State",
  showWindowControls = true,
  showLineNumbers = true,
  showIndentGuides = true,
  indentSize = 4,
  maxVisibleLines,
  dimOpacity = 0.34,
  fontSize = 21,
  lineHeight = 36,
  width = 1600,
  gap = 28,
  tokenizeLine,
  accentColor,
  style
}) => {
  const theme = useVideoTheme11();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame10();
  const { fps } = useSafeVideoConfig7();
  const sortedSteps = [...walkthroughSteps].sort((a, b) => a.startFrame - b.startFrame);
  let activeIdx = 0;
  for (let i = 0; i < sortedSteps.length; i += 1) {
    if (frame >= sortedSteps[i].startFrame) {
      activeIdx = i;
    }
  }
  const activeStep = sortedSteps[activeIdx];
  const prevStep = activeIdx > 0 ? sortedSteps[activeIdx - 1] : activeStep;
  const transitionProgress = activeIdx > 0 && activeStep ? spring7({
    frame: Math.max(0, frame - activeStep.startFrame),
    fps,
    config: { damping: 22, stiffness: 130 }
  }) : 1;
  let scrollOffsetLines = 0;
  if (maxVisibleLines && maxVisibleLines > 0 && activeStep) {
    const computeOffset = (step) => {
      const anchor = step.scrollToLine ?? step.focusRange[0];
      return Math.max(0, anchor - Math.max(1, Math.ceil(maxVisibleLines * 0.4)));
    };
    const currOffset = computeOffset(activeStep);
    const prevOffset = prevStep ? computeOffset(prevStep) : currOffset;
    scrollOffsetLines = interpolate9(transitionProgress, [0, 1], [prevOffset, currOffset]);
  }
  const lineHighlightSteps = sortedSteps.map((s) => ({
    range: s.focusRange,
    startFrame: s.startFrame,
    color: s.color,
    extraRanges: s.extraRanges
  }));
  const hasWatchPanel = sortedSteps.some(
    (s) => Boolean(s.variables?.length || s.arrayState || s.callStack?.length)
  );
  const snapshots = hasWatchPanel ? sortedSteps.map((s) => ({
    startFrame: s.startFrame,
    line: s.focusRange[0],
    label: s.title,
    variables: s.variables,
    arrayState: s.arrayState,
    callStack: s.callStack
  })) : [];
  const activeStepColor = activeStep?.color ?? resolvedAccent;
  return /* @__PURE__ */ jsxs11(
    "div",
    {
      role: "region",
      "aria-label": "Synchronized code walkthrough player",
      style: {
        width,
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        ...style
      },
      children: [
        sortedSteps.length > 0 && /* @__PURE__ */ jsxs11(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              padding: "10px 18px",
              borderRadius: 12,
              backgroundColor: theme.colors.surfaceCodeHeader,
              border: `1px solid ${theme.colors.border}`
            },
            children: [
              /* @__PURE__ */ jsxs11("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 12 }, children: [
                /* @__PURE__ */ jsxs11(
                  "span",
                  {
                    style: {
                      padding: "3px 10px",
                      borderRadius: 6,
                      backgroundColor: activeStepColor,
                      color: theme.colors.textOnAccent,
                      fontFamily: theme.typography.monoFamily,
                      fontSize: 14,
                      fontWeight: 700
                    },
                    children: [
                      "Step ",
                      activeIdx + 1,
                      "/",
                      sortedSteps.length
                    ]
                  }
                ),
                /* @__PURE__ */ jsx12("span", { style: { fontSize: 18, fontWeight: 600, color: theme.colors.textPrimary }, children: activeStep?.title })
              ] }),
              /* @__PURE__ */ jsx12("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 6 }, children: sortedSteps.map((st, idx) => {
                const isCurrent = idx === activeIdx;
                const isPast = idx < activeIdx;
                return /* @__PURE__ */ jsx12(
                  "span",
                  {
                    style: {
                      width: isCurrent ? 26 : 10,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: isCurrent ? activeStepColor : isPast ? theme.colors.textSecondary : theme.colors.border
                    }
                  },
                  `step-dot-${idx}`
                );
              }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxs11(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: hasWatchPanel ? "minmax(0, 1.25fr) minmax(0, 1fr)" : "minmax(0, 1fr)",
              gap,
              alignItems: "start"
            },
            children: [
              /* @__PURE__ */ jsxs11(
                CodeWindow,
                {
                  filename,
                  languageLabel,
                  language,
                  tabs,
                  activeTabId,
                  showWindowControls,
                  maxVisibleLines,
                  scrollOffsetLines,
                  fontSize,
                  lineHeight,
                  width: "100%",
                  tokenizeLine,
                  children: [
                    /* @__PURE__ */ jsx12(
                      LineHighlighter,
                      {
                        lines,
                        steps: lineHighlightSteps,
                        inlineHighlights: activeStep?.inlineHighlights,
                        dimOpacity,
                        showLineNumbers,
                        showIndentGuides,
                        indentSize,
                        accentColor: resolvedAccent
                      }
                    ),
                    activeStep?.annotation && /* @__PURE__ */ jsx12(
                      CodeAnnotation,
                      {
                        targetLine: activeStep.annotation.targetLine,
                        targetRange: activeStep.annotation.targetRange,
                        side: activeStep.annotation.side ?? (hasWatchPanel ? "bottom" : "right"),
                        maxWidth: activeStep.annotation.maxWidth ?? 460,
                        text: activeStep.annotation.text,
                        latex: activeStep.annotation.latex,
                        accentColor: activeStep.color ?? resolvedAccent,
                        delayFrames: activeStep.startFrame + 4
                      },
                      `csp-ann-${activeIdx}`
                    )
                  ]
                }
              ),
              hasWatchPanel && /* @__PURE__ */ jsx12(
                ExecutionWatchPanel,
                {
                  title: watchTitle,
                  snapshots,
                  width: "100%",
                  accentColor: activeStepColor
                }
              )
            ]
          }
        ),
        terminalLines && terminalLines.length > 0 && /* @__PURE__ */ jsx12(
          TerminalConsole,
          {
            title: terminalTitle,
            lines: terminalLines,
            width: "100%",
            fontSize: Math.max(18, fontSize - 2),
            lineHeight: Math.max(32, lineHeight - 4)
          }
        )
      ]
    }
  );
};

// src/libs/code/HttpApiPlayground.tsx
import { ClipWipe as ClipWipe3, Fade as Fade4, toRgba as toRgba2, useSafeFrame as useSafeFrame11, useVideoTheme as useVideoTheme12 } from "@lib/core";
import { jsx as jsx13, jsxs as jsxs12 } from "react/jsx-runtime";
var formatJsonLines = (value) => {
  if (value === void 0) return [];
  if (typeof value === "string") return value.split("\n");
  try {
    return JSON.stringify(value, null, 2).split("\n");
  } catch {
    return [String(value)];
  }
};
var tokenizeJsonLine = (line, theme) => {
  const basePal = getSyntaxPalette(theme.mode);
  const pal = {
    plain: theme.colors.textPrimary || basePal.plain,
    key: theme.colors.accent || basePal.attr,
    string: theme.colors.success || basePal.string,
    number: theme.colors.warning || basePal.number,
    keyword: theme.colors.seriesPalette[1] ?? basePal.type,
    punctuation: theme.colors.textMuted || basePal.punctuation
  };
  const tokens = [];
  const regex = /("(?:\\.|[^"\\])*"\s*:|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?|\s+|[{}[\],:])/g;
  let lastIndex = 0;
  let match = regex.exec(line);
  while (match !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), color: pal.plain });
    }
    const val = match[0];
    let color = pal.plain;
    if (val.startsWith('"') && val.endsWith(":")) {
      const colonIdx = val.lastIndexOf(":");
      tokens.push({ text: val.slice(0, colonIdx), color: pal.key });
      tokens.push({ text: val.slice(colonIdx), color: pal.punctuation });
      lastIndex = match.index + val.length;
      match = regex.exec(line);
      continue;
    } else if (val.startsWith('"')) {
      color = pal.string;
    } else if (val === "true" || val === "false" || val === "null") {
      color = pal.keyword;
    } else if (/^-?\d/.test(val)) {
      color = pal.number;
    } else if (/^[{}[\],:]+$/.test(val)) {
      color = pal.punctuation;
    }
    tokens.push({ text: val, color });
    lastIndex = match.index + val.length;
    match = regex.exec(line);
  }
  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), color: pal.plain });
  }
  return tokens;
};
var HttpApiPlayground = ({
  title = "REST API Playground",
  method = "GET",
  url,
  queryBadge,
  requestHeaders,
  requestBody,
  statusCode = 200,
  statusText = "OK",
  latencyMs = 28,
  responseHeaders,
  responseBody,
  highlightResponseLines,
  layout = "split",
  delayFrames = 0,
  responseDelayFrames = 24,
  width = 1360,
  fontSize = 18,
  lineHeight = 30,
  accentColor,
  style
}) => {
  const theme = useVideoTheme12();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame11();
  const methodColor = method === "GET" ? theme.colors.success : method === "POST" ? resolvedAccent : method === "DELETE" ? theme.colors.danger : theme.colors.warning;
  const statusColor = statusCode >= 500 ? theme.colors.danger : statusCode >= 400 ? theme.colors.warning : statusCode >= 300 ? resolvedAccent : theme.colors.success;
  const responseStart = delayFrames + responseDelayFrames;
  const responseReady = frame >= responseStart;
  const requestJsonLines = formatJsonLines(requestBody);
  const responseJsonLines = formatJsonLines(responseBody);
  const highlightSet = new Set(highlightResponseLines ?? []);
  const renderJsonBlock = (jsonLines, isResponse) => /* @__PURE__ */ jsx13(
    "div",
    {
      style: {
        padding: "12px 14px",
        borderRadius: 10,
        backgroundColor: theme.colors.surfaceCode,
        border: `1px solid ${theme.colors.borderSubtle}`,
        fontFamily: theme.typography.monoFamily,
        fontSize,
        lineHeight: `${lineHeight}px`
      },
      children: jsonLines.map((line, idx) => {
        const lineNum = idx + 1;
        const isHighlighted = isResponse && highlightSet.has(lineNum);
        const tokens = tokenizeJsonLine(line, theme);
        return /* @__PURE__ */ jsxs12(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              height: lineHeight,
              paddingLeft: 8,
              paddingRight: 8,
              borderRadius: 5,
              backgroundColor: isHighlighted ? theme.colors.accentSoft : "transparent",
              borderLeft: isHighlighted ? `3px solid ${resolvedAccent}` : "3px solid transparent",
              whiteSpace: "pre"
            },
            children: [
              /* @__PURE__ */ jsx13(
                "span",
                {
                  style: {
                    minWidth: 28,
                    marginRight: 14,
                    textAlign: "right",
                    fontSize: Math.max(13, fontSize - 3),
                    color: isHighlighted ? resolvedAccent : theme.colors.textMuted,
                    fontVariantNumeric: "tabular-nums",
                    userSelect: "none"
                  },
                  children: lineNum
                }
              ),
              /* @__PURE__ */ jsx13("span", { children: tokens.map((tok, tIdx) => /* @__PURE__ */ jsx13("span", { style: { color: tok.color }, children: tok.text }, `jt-${tIdx}`)) })
            ]
          },
          `json-${isResponse ? "res" : "req"}-${idx}`
        );
      })
    }
  );
  const renderHeaders = (headers) => /* @__PURE__ */ jsx13(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4,
        padding: "10px 14px",
        borderRadius: 8,
        backgroundColor: theme.colors.surface,
        border: `1px solid ${theme.colors.borderSubtle}`,
        fontFamily: theme.typography.monoFamily,
        fontSize: Math.max(14, fontSize - 3)
      },
      children: headers.map((h) => /* @__PURE__ */ jsxs12("div", { style: { display: "flex", flexDirection: "row", gap: 10 }, children: [
        /* @__PURE__ */ jsxs12("span", { style: { color: theme.colors.textMuted, fontWeight: 600 }, children: [
          h.key,
          ":"
        ] }),
        /* @__PURE__ */ jsx13("span", { style: { color: theme.colors.textPrimary }, children: h.value })
      ] }, h.key))
    }
  );
  return /* @__PURE__ */ jsxs12(
    "div",
    {
      role: "region",
      "aria-label": "HTTP API request and response playground",
      style: {
        width,
        maxWidth: "100%",
        backgroundColor: theme.colors.surfaceCode,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs12(
          "div",
          {
            style: {
              padding: "14px 20px",
              backgroundColor: theme.colors.surfaceCodeHeader,
              borderBottom: `1px solid ${theme.colors.borderSubtle}`,
              display: "flex",
              flexDirection: "column",
              gap: 12
            },
            children: [
              /* @__PURE__ */ jsxs12(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between"
                  },
                  children: [
                    /* @__PURE__ */ jsx13("span", { style: { fontSize: 16, fontWeight: 700, color: theme.colors.textSecondary }, children: title }),
                    /* @__PURE__ */ jsxs12("div", { style: { display: "flex", flexDirection: "row", alignItems: "center", gap: 10 }, children: [
                      /* @__PURE__ */ jsx13(
                        "span",
                        {
                          style: {
                            padding: "3px 10px",
                            borderRadius: 6,
                            backgroundColor: responseReady ? toRgba2(statusColor, 0.18, theme.colors.accentSoft) : theme.colors.surface,
                            border: `1px solid ${responseReady ? statusColor : theme.colors.border}`,
                            fontFamily: theme.typography.monoFamily,
                            fontSize: 14,
                            fontWeight: 700,
                            color: responseReady ? statusColor : theme.colors.textMuted
                          },
                          children: responseReady ? `${statusCode} ${statusText}` : "Pending..."
                        }
                      ),
                      responseReady && /* @__PURE__ */ jsxs12(
                        "span",
                        {
                          style: {
                            padding: "3px 9px",
                            borderRadius: 6,
                            backgroundColor: theme.colors.surface,
                            fontFamily: theme.typography.monoFamily,
                            fontSize: 13,
                            color: theme.colors.textSecondary
                          },
                          children: [
                            latencyMs,
                            " ms"
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxs12(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 14px",
                    borderRadius: 10,
                    backgroundColor: theme.colors.surfaceCode,
                    border: `1px solid ${theme.colors.border}`
                  },
                  children: [
                    /* @__PURE__ */ jsx13(
                      "span",
                      {
                        style: {
                          padding: "3px 10px",
                          borderRadius: 6,
                          backgroundColor: toRgba2(methodColor, 0.2, theme.colors.accentSoft),
                          color: methodColor,
                          fontFamily: theme.typography.monoFamily,
                          fontSize: 15,
                          fontWeight: 700,
                          flexShrink: 0
                        },
                        children: method
                      }
                    ),
                    /* @__PURE__ */ jsx13(
                      "span",
                      {
                        style: {
                          fontFamily: theme.typography.monoFamily,
                          fontSize: 18,
                          color: theme.colors.textPrimary,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          flex: 1
                        },
                        children: url
                      }
                    ),
                    queryBadge && /* @__PURE__ */ jsx13(
                      "span",
                      {
                        style: {
                          fontFamily: theme.typography.monoFamily,
                          fontSize: 13,
                          color: resolvedAccent,
                          backgroundColor: theme.colors.accentSoft,
                          padding: "2px 8px",
                          borderRadius: 5,
                          flexShrink: 0
                        },
                        children: queryBadge
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxs12(
          "div",
          {
            style: {
              padding: 18,
              display: "grid",
              gridTemplateColumns: layout === "split" ? "minmax(0, 1fr) minmax(0, 1.15fr)" : "minmax(0, 1fr)",
              gap: 18
            },
            children: [
              /* @__PURE__ */ jsx13(Fade4, { delayFrames, inFrames: 10, children: /* @__PURE__ */ jsxs12("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
                /* @__PURE__ */ jsx13(
                  "span",
                  {
                    style: {
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.07em",
                      textTransform: "uppercase",
                      color: theme.colors.textMuted
                    },
                    children: "Request"
                  }
                ),
                requestHeaders && requestHeaders.length > 0 && renderHeaders(requestHeaders),
                requestJsonLines.length > 0 ? renderJsonBlock(requestJsonLines, false) : /* @__PURE__ */ jsx13(
                  "div",
                  {
                    style: {
                      padding: "12px 14px",
                      borderRadius: 10,
                      backgroundColor: theme.colors.surface,
                      border: `1px dashed ${theme.colors.border}`,
                      fontFamily: theme.typography.monoFamily,
                      fontSize: 15,
                      color: theme.colors.textMuted
                    },
                    children: "No request body"
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsx13(Fade4, { delayFrames: responseStart, inFrames: 12, children: /* @__PURE__ */ jsx13(ClipWipe3, { direction: "ttb", delayFrames: responseStart, durationFrames: 16, children: /* @__PURE__ */ jsxs12("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
                /* @__PURE__ */ jsxs12(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between"
                    },
                    children: [
                      /* @__PURE__ */ jsx13(
                        "span",
                        {
                          style: {
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "0.07em",
                            textTransform: "uppercase",
                            color: theme.colors.textMuted
                          },
                          children: "Response"
                        }
                      ),
                      /* @__PURE__ */ jsxs12(
                        "span",
                        {
                          style: {
                            fontFamily: theme.typography.monoFamily,
                            fontSize: 13,
                            fontWeight: 700,
                            color: statusColor
                          },
                          children: [
                            "HTTP ",
                            statusCode,
                            " ",
                            statusText
                          ]
                        }
                      )
                    ]
                  }
                ),
                responseHeaders && responseHeaders.length > 0 && renderHeaders(responseHeaders),
                responseJsonLines.length > 0 && renderJsonBlock(responseJsonLines, true)
              ] }) }) })
            ]
          }
        )
      ]
    }
  );
};
export {
  CodeAnnotation,
  CodeContextProvider,
  CodeDiff,
  CodeReveal,
  CodeStepPlayer,
  CodeWindow,
  ExecutionWatchPanel,
  FileTreeExplorer,
  HttpApiPlayground,
  LineHighlighter,
  NotebookCodeCell,
  PseudocodeBlock,
  TerminalConsole,
  getSyntaxPalette,
  getTokenizerForLanguage,
  inferCodeLanguage,
  sliceTokensToLength,
  tokenizeCodeLine,
  tokenizeCpp,
  tokenizeHtml,
  tokenizeJsTs,
  tokenizePlain,
  tokenizePython,
  tokenizeSql,
  useCodeContext
};
//# sourceMappingURL=index.js.map
