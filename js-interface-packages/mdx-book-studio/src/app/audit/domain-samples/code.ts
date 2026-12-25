export const CODE_AUDIT_SAMPLES: Readonly<Record<string, Record<string, unknown>>> = {
  CodeWindowView: { code: "function sum(a: number, b: number) {\n  return a + b;\n}", language: "ts" },
  CodeDiffView: { lines: [{ type: "remove", text: "while (lo < hi) {" }, { type: "add", text: "while (lo <= hi) {" }] },
  TraceTableView: {
    columns: ["lo", "hi"],
    steps: [{ step: 1, values: { lo: 0, hi: 7 } }, { step: 2, values: { lo: 4, hi: 7 } }],
  },
};
