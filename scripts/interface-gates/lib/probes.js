// Chạy trong trang. Mọi phép đo DOM dùng chung nằm ở window.__gates.
(() => {
  const SKIP = '.katex-mathml,title,desc,style,script,noscript,template,textarea,option';
  const CODE = '.katex,pre,code,textarea';
  const MARKS = 'svg path,svg circle,svg line,svg rect,svg polygon,svg polyline,svg ellipse,svg text,canvas,img,video,audio,iframe,input,hr,td';
  const COMMANDS = 'frac|dfrac|tfrac|sqrt|cdot|times|implies|Rightarrow|nabla|partial|Delta|alpha|beta|gamma|lambda|omega|theta|vec|overrightarrow|widehat|mathrm|mathbf|mathcal|mathbb|text|xrightarrow|hspace|quad|infty|int|sum|lim|left|right|begin|end|circ|angle|triangle|leq|geq|neq|approx|pm|to';
  const RAW_LATEX = new RegExp(`\\$[^$\\n]{1,80}\\$|\\\\(${COMMANDS})(?![A-Za-z])`);
  // Dấu "\\frac" trong nguồn KaTeX là xuống dòng rồi chữ "frac": thừa dấu thoát.
  const DOUBLE_ESCAPE = new RegExp(`(^|[^\\\\])\\\\\\\\(${COMMANDS})(?![A-Za-z])|[\\t\\f\\v\\u0008]|(^|[^\\\\A-Za-z])(frac|sqrt|vec|overrightarrow|mathrm|mathbf|mathcal|mathbb)\\{`);
  const GARBAGE = /\b(NaN|undefined|Infinity)\b|\[object [A-Z]\w*\]|Ã[\u0080-\u00bf—–]|â€/;
  // Remotion Player thay cả khung bằng "⚠️" khi component ném lỗi.
  const BROKEN = /(^⚠️?$|đã xảy ra lỗi|something went wrong|error boundary|không tìm thấy nội dung|không tải được|HTTP \d{3}\b)/i;
  const clip = (text, max = 60) => text.replace(/\s+/g, ' ').trim().slice(0, max);
  const inked = (rect) => rect.width >= 1 && rect.height >= 1;

  function opacityOf(element, root) {
    let value = 1;
    for (let node = element; node && node !== root.parentElement; node = node.parentElement) value *= Number(getComputedStyle(node).opacity);
    return value;
  }

  /** Tỷ lệ phóng thật của một phần tử so với cỡ chữ CSS của nó. */
  function scaleOf(element) {
    if (element.getScreenCTM) {
      const matrix = element.getScreenCTM();
      if (matrix) return Math.hypot(matrix.a, matrix.b);
    }
    let scale = 1;
    for (let node = element; node; node = node.parentElement) {
      if (node.tagName === 'foreignObject') return scale * scaleOf(node);
      const { transform, scale: ownScale } = getComputedStyle(node);
      if (transform !== 'none') {
        const matrix = new DOMMatrix(transform);
        scale *= Math.hypot(matrix.a, matrix.b);
      }
      if (ownScale && ownScale !== 'none') scale *= Number(ownScale.split(' ')[0]) || 1;
    }
    return scale;
  }

  /** Các dòng chữ nhìn thấy. Một công thức KaTeX tính là một khối. */
  function textRuns(root) {
    const runs = [];
    const seen = new Set();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent.trim();
      if (!text) continue;
      const parent = node.parentElement;
      if (parent.closest(SKIP)) continue;
      const katex = parent.closest('.katex');
      if (katex && seen.has(katex)) continue;
      if (katex) seen.add(katex);
      const element = katex ?? parent;
      const style = getComputedStyle(element);
      if (style.visibility === 'hidden') continue;
      const opacity = opacityOf(element, root);
      if (opacity < 0.02) continue;
      const range = document.createRange();
      range.selectNodeContents(katex ? (katex.querySelector('.katex-html') ?? katex) : node);
      // Câu xuống dòng có một ô cho mỗi dòng; ô bao chung sẽ phủ cả chữ của câu khác.
      const rects = (katex ? [range.getBoundingClientRect()] : [...range.getClientRects()]).filter(inked);
      if (rects.length) runs.push({ element, node, katex: Boolean(katex), text: katex ? clip(katex.querySelector('annotation')?.textContent ?? katex.textContent) : text, rects, rect: rects[0], opacity });
    }
    return runs;
  }

  /** Chữ nhìn thấy cùng vị trí, để so với dữ liệu đưa vào. */
  const texts = (root) => textRuns(root).map(({ element, text, rect }) => ({ text, part: element.closest('[data-part]')?.dataset.part ?? null, x: rect.left, y: rect.top + rect.height / 2 }));

  /** Màn hình còn đang nạp nội dung không. */
  const loading = () => Boolean(document.querySelector('[data-studio-state="loading"]')) || textRuns(document.body).some((run) => /^Đang (tải|mở|dựng)/.test(run.text) && !run.element.closest(CODE));

  /**
   * Công thức bị ẩn riêng: chính nó không hiện trong khi phần tử chứa nó vẫn hiện.
   * Ẩn cả khối chứa (bước chưa tới) thì không tính.
   */
  function hiddenFormulas(root) {
    const gone = (node) => {
      const style = getComputedStyle(node);
      return style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) === 0;
    };
    return [...root.querySelectorAll('.katex')].filter((katex) => {
      const host = (katex.closest('.katex-display') ?? katex).parentElement;
      const box = host.getBoundingClientRect();
      if (!inked(box) || getComputedStyle(host).visibility === 'hidden' || opacityOf(host, root) < 0.02) return false;
      return [katex.closest('.katex-display'), katex, katex.querySelector('.katex-html')].some((node) => node && gone(node));
    });
  }

  /** Nội dung có hiện, có sạch không. */
  function content(root) {
    const runs = textRuns(root);
    const marks = [...root.querySelectorAll(MARKS)].filter((node) => {
      const rect = node.getBoundingClientRect();
      return rect.width >= 1 || rect.height >= 1;
    }).length;
    const plain = runs.filter((run) => !run.katex && !run.element.closest(CODE));
    const formulas = [...root.querySelectorAll('.katex annotation')].map((node) => node.textContent);
    const katexBroken = [...root.querySelectorAll('.katex-error,[data-latex-error],.katex [style*="cc0000"]')].filter((node) => inked(node.getBoundingClientRect()));
    const alert = root.querySelector('[data-studio-state="error"],[data-studio-state="not-found"],[role="alert"]');
    const hidden = hiddenFormulas(root);
    const first = (list) => (list === undefined ? null : clip(list));
    return {
      characters: runs.reduce((total, run) => total + run.text.length, 0),
      marks,
      garbage: first(plain.find((run) => GARBAGE.test(run.text))?.text),
      rawLatex: first(plain.find((run) => RAW_LATEX.test(run.text))?.text),
      lostEscape: first(formulas.find((source) => DOUBLE_ESCAPE.test(source))),
      katexHidden: hidden.length ? clip(hidden[0].querySelector('annotation')?.textContent ?? hidden[0].textContent) : null,
      katexError: katexBroken.length ? clip(katexBroken[0].getAttribute('title') || katexBroken[0].textContent, 120) : null,
      broken: alert && inked(alert.getBoundingClientRect()) ? clip(alert.textContent, 120) : first(plain.find((run) => BROKEN.test(run.text))?.text),
    };
  }

  /** Vùng cắt gần nhất mà chữ bị khuất, tính cả ô chữ cắt bằng dấu ba chấm. */
  function clippedBy(element, rect, root) {
    for (let node = element; node; node = node.parentElement) {
      if (node.hasAttribute('data-ws-offscreen')) return false;
      const style = getComputedStyle(node);
      const isSvg = node.tagName === 'svg';
      const cuts = isSvg ? style.overflow !== 'visible' : style.overflowX !== 'visible' || style.overflowY !== 'visible';
      const scrolls = /auto|scroll/.test(style.overflowX + style.overflowY);
      if (cuts && !scrolls) {
        const box = node.getBoundingClientRect();
        if (box.width > 2) {
          const slack = Math.max(2, rect.height * 0.12);
          if (rect.right > box.right + 2 || rect.left < box.left - 2 || rect.bottom > box.bottom + slack || rect.top < box.top - slack) return true;
        }
      }
      if (node === root) break;
    }
    return false;
  }

  /**
   * Hình học của một mục ở kích thước thiết kế.
   * stageScale là tỷ lệ thu nhỏ của khung xem; mọi số đo chia lại cho nó.
   */
  function geometry(root, { stageScale, minFont }) {
    const runs = textRuns(root);
    const found = {};
    const add = (check, detail) => ((found[check] ??= []).push(detail));
    const box = root.getBoundingClientRect();
    const sideways = Math.round((root.scrollWidth - root.clientWidth) / stageScale);
    if (sideways > 1) add('overflow', `tràn ngang ${sideways}px`);
    const down = root.scrollHeight - root.clientHeight;
    if (getComputedStyle(root).overflowY !== 'visible' && down > 2) add('overflow', `tràn dọc ${down}px`);

    for (const run of runs) {
      if (run.rects.some((rect) => rect.right > box.right + 2 || rect.left < box.left - 2 || clippedBy(run.element, rect, root))) add('clip', clip(run.text, 40));
      if (run.opacity < 0.1) continue;
      const style = getComputedStyle(run.element);
      // KaTeX mặc định phóng chữ gốc 1,21 lần (hình chuyên ngành đặt về 1); so theo cỡ chữ của câu chứa nó.
      // Chỉ trừ phần phóng to đó: công thức bị thu nhỏ riêng phải tính đúng cỡ đang hiện.
      const ratio = run.katex ? parseFloat(style.fontSize) / parseFloat(getComputedStyle(run.element.parentElement).fontSize) || 1 : 1;
      const zoom = Math.min(1.21, Math.max(1, ratio));
      const size = (parseFloat(style.fontSize) * scaleOf(run.element)) / stageScale / zoom;
      const declared = run.element.closest('[data-text-role]')?.dataset.textRole;
      const inSvg = run.element.closest('svg');
      const paragraph = run.element.closest('p,li');
      const role = declared in minFont ? declared : inSvg ? 'label' : paragraph && clip(paragraph.textContent, 200).length >= 60 ? 'body' : 'caption';
      if (size < minFont[role] - 0.25) add(`font-${role}`, `${size.toFixed(1)}px "${clip(run.text, 28)}"`);
    }

    const visible = runs.filter((run) => run.opacity >= 0.5 && !run.element.closest('[data-ws-offscreen]')).flatMap((run) => run.rects.map((rect) => ({ ...run, rect })));
    for (let i = 0; i < visible.length; i += 1) {
      for (let j = i + 1; j < visible.length; j += 1) {
        const a = visible[i];
        const b = visible[j];
        if (a.node === b.node) continue;
        const x = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
        const y = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
        if (x <= 2 || y <= 2) continue;
        if (x * y > 0.25 * Math.min(a.rect.width * a.rect.height, b.rect.width * b.rect.height)) add('overlap', `"${clip(a.text, 20)}" × "${clip(b.text, 20)}"`);
      }
    }
    // Cỡ chữ nhỏ nhất đứng đầu.
    for (const [check, details] of Object.entries(found)) if (check.startsWith('font-')) details.sort((a, b) => parseFloat(a) - parseFloat(b));
    return Object.entries(found).map(([check, details]) => ({ check, count: details.length, detail: details.slice(0, 3).join(' · ') }));
  }

  const rgba = (value) => {
    const srgb = /color\(srgb/.test(value);
    const parts = (value.match(/-?[\d.]+(e-?\d+)?/g) ?? []).map(Number);
    if (parts.length < 3) return null;
    return { rgb: parts.slice(0, 3).map((v) => (srgb ? v * 255 : v)), alpha: parts[3] ?? 1 };
  };
  const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  /** Chrome giữ nguyên oklch(), lab()… trong getComputedStyle, nên quy về RGB qua canvas. */
  function color(value) {
    if (/^(rgb|color\(srgb )/.test(value)) return rgba(value);
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = value;
    canvas.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
    return { rgb: [r, g, b], alpha: a / 255 };
  }

  /** Màu chữ và vị trí chữ so với góc của mục, để đối chiếu với ảnh nền đã giấu chữ. */
  function inks(root) {
    const origin = root.getBoundingClientRect();
    const boxes = (selector) => [...root.querySelectorAll(selector)].map((node) => node.getBoundingClientRect());
    const scrims = boxes('[data-spotlight-scrim]');
    const apertures = boxes('[data-spotlight-aperture]');
    const holds = (box, x, y) => x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
    /** Chữ nằm dưới màn tối của đèn rọi, ngoài mọi ô tiêu điểm. Không thấy ô nào thì không coi là tối. */
    const dimmed = (run) => {
      if (!apertures.length || run.element.closest('[data-spotlight-note]')) return false;
      const x = run.rect.left + run.rect.width / 2;
      const y = run.rect.top + run.rect.height / 2;
      return scrims.some((box) => holds(box, x, y)) && !apertures.some((box) => holds(box, x, y));
    };
    return textRuns(root).map((run) => {
      const target = run.katex ? (run.element.querySelector('.katex-html') ?? run.element) : run.element;
      const style = getComputedStyle(target);
      const paint = run.element.closest('svg') && !run.katex && run.element.tagName !== 'DIV' && run.element.ownerSVGElement ? style.fill : style.webkitTextFillColor || style.color;
      const value = color(paint);
      return {
        text: clip(run.text, 36),
        katex: run.katex,
        role: run.element.closest('[data-theme-role]')?.dataset.themeRole ?? null,
        size: parseFloat(style.fontSize) * scaleOf(run.element),
        rgb: value?.rgb ?? null,
        alpha: (value?.alpha ?? 1) * run.opacity,
        opacity: run.opacity,
        dimmed: dimmed(run),
        x: run.rect.left - origin.left,
        y: run.rect.top - origin.top,
        width: run.rect.width,
        height: run.rect.height,
      };
    });
  }

  const veil = document.createElement('style');
  veil.textContent = '*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important}svg text,svg tspan{fill:transparent!important;stroke:transparent!important}';
  const setTextHidden = (hidden) => (hidden ? document.head.append(veil) : veil.remove());

  window.__gates = { loading, texts, content, geometry, inks, setTextHidden, scaleOf };
})();
