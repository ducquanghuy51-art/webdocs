export const CODE_AUDIT_SAMPLES: Readonly<Record<string, Record<string, unknown>>> = {
  CodeWindowView: { code: "function sum(a: number, b: number) {\n  return a + b;\n}", language: "ts" },
  CodeDiffView: { lines: [{ type: "remove", text: "while (lo < hi) {" }, { type: "add", text: "while (lo <= hi) {" }] },
  TraceTableView: {
    columns: ["step", "lo", "hi"],
    steps: [{ step: 1, values: { step: 1, lo: 0, hi: 7 } }, { step: 2, values: { step: 2, lo: 4, hi: 7 } }],
  },
};
