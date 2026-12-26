/** Cảnh ít nội dung được phóng tối đa chừng này. */
const MAX_GROWTH = 1.75;
/** Chừa lại chừng này chiều cao cho thoáng. */
const FILL_HEIGHT = 0.9;
/** Chữ lớn nhất sau khi phóng, theo cạnh ngắn của cảnh. */
const MAX_TEXT_RATIO = 0.15;
/** Chữ hẹp hơn phần này của cột thì thu cột lại và đặt giữa khung. */
const NARROW_CONTENT = 0.72;

interface Block {
  element: HTMLElement;
  height: number;
  spill: number;
}

/** Bề rộng phần nội dung bị tràn khỏi khối. */
const spillOf = (element: HTMLElement): number => element.scrollWidth - element.clientWidth;

/** Chụp lại bố cục ở cỡ gốc; chữ lớn (tiêu đề, câu nêu bật) không được thêm dòng khi phóng. */
function snapshot(column: HTMLElement) {
  const elements = [column, ...column.querySelectorAll<HTMLElement>('div, p, h1, li, ul, ol')].filter(
    (element) => !element.closest('.katex'),
  );
  let largestText = 0;
  const blocks: Block[] = elements.map((element) => {
    const ownText = [...element.childNodes].some((node) => node.textContent?.trim() && node.nodeName !== 'DIV');
    if (ownText) largestText = Math.max(largestText, parseFloat(getComputedStyle(element).fontSize) || 0);
    return {element, height: element.offsetHeight, spill: spillOf(element)};
  });
  return {blocks, largestText};
}

/**
 * Phóng cột nội dung cho đầy chỗ trống mà không tràn, không cắt và không làm tiêu đề xuống thêm dòng.
 * `shortSide` là cạnh ngắn của cảnh, `headline` là cỡ chữ từ đó trở lên được giữ nguyên số dòng.
 */
export function growColumn(box: HTMLElement, column: HTMLElement, shortSide: number, headline: number): number {
  const {blocks, largestText} = snapshot(column);
  const headlines = blocks.filter(
    ({element}) => element.tagName === 'H1' || parseFloat(getComputedStyle(element).fontSize) >= headline,
  );
  const limit = Math.max(1, Math.min(MAX_GROWTH, (shortSide * MAX_TEXT_RATIO) / Math.max(1, largestText)));
  const fits = (scale: number): boolean => {
    column.style.zoom = String(scale);
    return (
      column.offsetHeight * scale <= box.clientHeight * FILL_HEIGHT &&
      headlines.every(({element, height}) => element.offsetHeight <= height + 2) &&
      blocks.every(({element, spill}) => spillOf(element) <= Math.max(1, spill))
    );
  };
  if (limit > 1 && !fits(limit)) {
    let low = 1;
    let high = limit;
    for (let round = 0; round < 7; round += 1) {
      const middle = (low + high) / 2;
      if (fits(middle)) low = middle;
      else high = middle;
    }
    column.style.zoom = String(low);
    return low;
  }
  column.style.zoom = String(limit);
  return limit;
}

/** Nội dung chỉ chiếm một phần bề ngang thì thu hai lề đều nhau để cả khối nằm giữa. */
export function centerNarrowColumn(column: HTMLElement): void {
  const frame = column.getBoundingClientRect();
  if (frame.width <= 0) return;
  let right = 0;
  const range = document.createRange();
  const walker = document.createTreeWalker(column, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent?.trim() || node.parentElement?.closest('.katex-mathml')) continue;
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) right = Math.max(right, rect.right - frame.left);
  }
  for (const figure of column.querySelectorAll('svg, img, canvas, table')) {
    if (figure.closest('.katex')) continue;
    right = Math.max(right, figure.getBoundingClientRect().right - frame.left);
  }
  const used = right / frame.width;
  if (used <= 0 || used >= NARROW_CONTENT) return;
  const height = column.offsetHeight;
  // Lề tính theo phần trăm nên đúng ở mọi mức phóng.
  column.style.paddingInline = `${(((1 - used) / 2) * 100 - 1).toFixed(2)}%`;
  if (column.offsetHeight > height + 2) column.style.paddingInline = '';
}
