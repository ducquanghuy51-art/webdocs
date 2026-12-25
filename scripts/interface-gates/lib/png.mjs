import { inflateSync } from 'node:zlib';

/** Giải mã PNG 8 bit không xen kẽ do Chromium chụp ra thành RGBA. */
export function decodePng(buffer) {
  let offset = 8;
  let width = 0;
  let height = 0;
  let channels = 4;
  const parts = [];
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('latin1', offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      channels = { 2: 3, 6: 4 }[data[9]];
      if (data[8] !== 8 || !channels || data[12]) throw new Error('PNG không đúng dạng Chromium thường chụp');
    } else if (type === 'IDAT') parts.push(data);
    offset += length + 12;
  }
  const raw = inflateSync(Buffer.concat(parts));
  const stride = width * channels;
  const lines = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (stride + 1)];
    const from = y * (stride + 1) + 1;
    const to = y * stride;
    for (let x = 0; x < stride; x += 1) {
      const left = x >= channels ? lines[to + x - channels] : 0;
      const up = y ? lines[to + x - stride] : 0;
      let guess = 0;
      if (filter === 1) guess = left;
      else if (filter === 2) guess = up;
      else if (filter === 3) guess = (left + up) >> 1;
      else if (filter === 4) {
        const corner = y && x >= channels ? lines[to + x - stride - channels] : 0;
        const p = left + up - corner;
        const a = Math.abs(p - left);
        const b = Math.abs(p - up);
        const c = Math.abs(p - corner);
        guess = a <= b && a <= c ? left : b <= c ? up : corner;
      }
      lines[to + x] = raw[from + x] + guess;
    }
  }
  const at = (x, y) => (y * width + x) * channels;
  return { width, height, pixel: (x, y) => [lines[at(x, y)], lines[at(x, y) + 1], lines[at(x, y) + 2]] };
}

/** Màu trung bình của từng ô 8 px: đủ thấy một nét mảnh đổi màu, bỏ qua sai số ±1 của bộ vẽ. */
export function blockMeans(image, size = 8) {
  const columns = Math.ceil(image.width / size);
  const sums = new Float32Array(columns * Math.ceil(image.height / size) * 3);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const cell = (Math.floor(y / size) * columns + Math.floor(x / size)) * 3;
      const rgb = image.pixel(x, y);
      for (let c = 0; c < 3; c += 1) sums[cell + c] += rgb[c] / (size * size);
    }
  }
  return sums;
}

export const sameBlocks = (a, b) => a.length === b.length && a.every((value, i) => Math.abs(value - b[i]) <= 1);

const linear = (value) => (value / 255 <= 0.03928 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);

export function contrast(a, b) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

export const blend = (front, alpha, back) => front.map((value, i) => value * alpha + back[i] * (1 - alpha));
export const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
export const fromHex = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Màu chiếm nhiều điểm ảnh nhất trong một vùng, lấy mẫu thưa để nhanh. */
export function dominantColor(image, { x, y, width, height }, samples = 400) {
  const x0 = Math.max(0, Math.floor(x));
  const y0 = Math.max(0, Math.floor(y));
  const x1 = Math.min(image.width, Math.ceil(x + width));
  const y1 = Math.min(image.height, Math.ceil(y + height));
  if (x1 <= x0 || y1 <= y0) return null;
  const step = Math.max(1, Math.round(Math.sqrt(((x1 - x0) * (y1 - y0)) / samples)));
  const tally = new Map();
  for (let py = y0; py < y1; py += step) {
    for (let px = x0; px < x1; px += step) {
      const rgb = image.pixel(px, py);
      const key = (rgb[0] << 16) | (rgb[1] << 8) | rgb[2];
      const entry = tally.get(key) ?? { rgb, count: 0 };
      entry.count += 1;
      tally.set(key, entry);
    }
  }
  return [...tally.values()].reduce((best, entry) => (entry.count > best.count ? entry : best)).rgb;
}
