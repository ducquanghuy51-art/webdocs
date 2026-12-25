/** Số viết theo quy ước tiếng Việt: dấu phẩy thập phân, dấu trừ thật, khoảng trắng hẹp giữa các nhóm ba chữ số. */
const GROUP_SPACE = '\u202f';

/** `digits` là số chữ số thập phân cố định; bỏ trống thì viết gọn, tối đa sáu chữ số có nghĩa sau khi làm tròn. */
export function formatVi(value: number, digits?: number): string {
  const rounded = digits === undefined ? Number(value.toPrecision(Math.max(6, wholeDigits(value)))) : value;
  const text = digits === undefined ? plain(Math.abs(rounded)) : Math.abs(value).toFixed(digits);
  const [whole, fraction] = text.split('.');
  const grouped = whole.length > 4 ? whole.replace(/\B(?=(\d{3})+$)/g, GROUP_SPACE) : whole;
  const negative = rounded < 0 && /[1-9]/.test(text);
  return `${negative ? '−' : ''}${grouped}${fraction ? `,${fraction}` : ''}`;
}

/** Số chữ số thập phân mà người soạn đã viết. */
export function decimalsOf(value: number): number {
  return plain(value).split('.')[1]?.length ?? 0;
}

/** Nối số với đơn vị; `%` và `°` viết liền, đơn vị khác cách một khoảng không ngắt dòng. */
export function withUnit(text: string, unit = ''): string {
  return !unit || /^[%°\s]/.test(unit) ? text + unit : `${text}\u00a0${unit}`;
}

/**
 * Sai lệch chấp nhận khi so số người soạn ghi với số tính lại: đúng bằng sai số làm tròn của số đã ghi,
 * nhưng không quá `limit` để số viết quá thô vẫn bị phát hiện.
 */
export function roundingTolerance(written: number, limit: number): number {
  return Math.max(Math.min(0.5000001 * 10 ** -decimalsOf(written), limit), Math.abs(written) * 1e-9, 1e-9);
}

/** `String(1e-7)` ra dạng mũ; ở đây cần dạng thập phân. */
function plain(value: number): string {
  const text = String(value);
  if (!text.includes('e')) return text;
  return value.toFixed(20).replace(/\.?0+$/, '');
}

function wholeDigits(value: number): number {
  return Math.min(21, Math.max(1, Math.floor(Math.log10(Math.abs(value) || 1)) + 1));
}

/** "A", "A và B", "A, B và C". */
export function joinVi(items: readonly string[]): string {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} và ${items[items.length - 1]}`;
}
