// Mô phỏng parabol y = ax² + bx + c, viết bằng TypeScript và vẽ bằng fastcalc.js.
// Compiler gom file này (cùng fastcalc.js) thành một file HTML tự đủ.
import { FastCalc } from "fastcalc.js";
import { renderSvgString } from "fastcalc.js/svg";

interface Colors {
  text: string;
  muted: string;
  line: string;
  accent: string;
  accent2: string;
  background: string;
}

export default function mount(root: HTMLElement, context: { colors: Colors }) {
  const { colors } = context;
  const theme = {
    showBackground: false,
    slots: {
      canvas: { fill: "none" },
      grid: { stroke: colors.line },
      axis: { stroke: colors.muted },
      curvePrimary: { stroke: colors.accent },
      curveSecondary: { stroke: colors.accent2 },
      asymptote: { stroke: colors.muted },
      point: { stroke: colors.accent, fill: colors.accent },
      region: { stroke: colors.accent, fill: colors.accent, opacity: 0.18 },
      label: { fill: colors.text },
    },
  };

  root.style.cssText = "display:flex;flex-direction:column;gap:8px;padding:8px;";
  const plot = document.createElement("div");
  plot.style.cssText = "flex:1;min-height:0;";
  const formula = document.createElement("div");
  formula.id = "formula";
  formula.style.cssText = "text-align:center;font-size:18px;";
  const controls = document.createElement("div");
  controls.style.cssText = "display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center;";
  root.append(plot, formula, controls);

  const values: Record<string, number> = { a: 1, b: -2, c: -1 };
  const inputs: Record<string, HTMLInputElement> = {};

  function draw() {
    const { a, b, c } = values;
    formula.textContent = `y = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)}`;
    const calc = new FastCalc({ locale: "en" });
    calc.newFunction({ name: "f", expression: `${a}*x^2 + ${b}*x + ${c}` });
    const scene = calc.plot("f", {
      range: [-5, 5],
      theme,
      viewport: { xMin: -5, xMax: 5, yMin: -6, yMax: 6, yLabel: "" },
      yClip: 100,
      zeros: true,
      labels: false,
    });
    plot.innerHTML = renderSvgString(scene, { idPrefix: "parabola", openMarkerFill: colors.background });
    const svg = plot.querySelector("svg");
    if (svg) {
      svg.style.width = "100%";
      svg.style.height = "100%";
    }
  }

  for (const name of ["a", "b", "c"] as const) {
    const label = document.createElement("label");
    label.textContent = name;
    label.htmlFor = `slider-${name}`;
    const input = document.createElement("input");
    input.type = "range";
    input.id = `slider-${name}`;
    input.min = "-3";
    input.max = "3";
    input.step = "0.5";
    input.value = String(values[name]);
    const shown = document.createElement("span");
    shown.textContent = String(values[name]);
    input.addEventListener("input", () => {
      values[name] = Number(input.value);
      shown.textContent = input.value;
      draw();
    });
    inputs[name] = input;
    controls.append(label, input, shown);
  }
  draw();
}
