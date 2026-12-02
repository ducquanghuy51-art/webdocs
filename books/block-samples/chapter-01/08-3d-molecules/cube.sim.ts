// Hình lập phương 3D xoay được, vẽ bằng fastgeo: kéo chuột hoặc dùng hai thanh trượt để đổi góc nhìn.
// Cạnh khuất tự động nét đứt; mặt cắt chéo ACGE được tô nổi.
import { renderCube } from "./cube-figure.ts";

export default function mount(root: HTMLElement) {
  root.style.cssText = "display:flex;flex-direction:column;gap:8px;padding:8px;box-sizing:border-box;";
  const plot = document.createElement("div");
  plot.style.cssText = "flex:1;min-height:0;cursor:grab;touch-action:none;user-select:none;";
  const controls = document.createElement("div");
  controls.style.cssText = "display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center;";
  root.append(plot, controls);

  const view = { azimuth: 40, elevation: 25 };
  const draw = () => {
    plot.innerHTML = renderCube(view.azimuth, view.elevation);
    const svg = plot.querySelector("svg");
    if (svg) {
      svg.style.width = "100%";
      svg.style.height = "100%";
      svg.style.pointerEvents = "none";
    }
  };

  const sliders: Record<string, { input: HTMLInputElement; shown: HTMLSpanElement }> = {};
  const addSlider = (key: "azimuth" | "elevation", text: string, min: number, max: number) => {
    const label = document.createElement("label");
    label.textContent = text;
    label.htmlFor = `slider-${key}`;
    const input = document.createElement("input");
    input.type = "range";
    input.id = `slider-${key}`;
    input.min = String(min);
    input.max = String(max);
    input.step = "1";
    input.value = String(view[key]);
    const shown = document.createElement("span");
    shown.textContent = `${view[key]}°`;
    input.addEventListener("input", () => {
      view[key] = Number(input.value);
      shown.textContent = `${view[key]}°`;
      draw();
    });
    sliders[key] = { input, shown };
    controls.append(label, input, shown);
  };
  addSlider("azimuth", "Xoay", 0, 360);
  addSlider("elevation", "Nâng", -80, 80);

  let last: { x: number; y: number } | null = null;
  plot.addEventListener("pointerdown", (event) => {
    last = { x: event.clientX, y: event.clientY };
    plot.setPointerCapture(event.pointerId);
    plot.style.cursor = "grabbing";
  });
  plot.addEventListener("pointermove", (event) => {
    if (!last) return;
    view.azimuth = (((view.azimuth + (event.clientX - last.x) * 0.5) % 360) + 360) % 360;
    view.elevation = Math.max(-80, Math.min(80, view.elevation + (event.clientY - last.y) * 0.5));
    last = { x: event.clientX, y: event.clientY };
    for (const key of ["azimuth", "elevation"] as const) {
      const { input, shown } = sliders[key]!;
      input.value = String(Math.round(view[key]));
      shown.textContent = `${Math.round(view[key])}°`;
    }
    draw();
  });
  const stop = () => {
    last = null;
    plot.style.cursor = "grab";
  };
  plot.addEventListener("pointerup", stop);
  plot.addEventListener("pointercancel", stop);
  draw();
}
