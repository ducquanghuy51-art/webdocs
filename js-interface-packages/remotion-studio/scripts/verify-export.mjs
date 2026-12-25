/**
 * Cổng xuất video: gộp mã một lần bằng đúng cấu hình của `npm run render`, rồi xuất
 * một khung hình của mỗi composition đại diện. Bước nào hỏng thì thoát với mã 1.
 *
 * Dùng: npm run verify:export [-- <thư mục để lưu ảnh>]
 * Trình duyệt: đặt REMOTION_BROWSER_EXECUTABLE để dùng bản Chromium có sẵn.
 */
import {spawnSync} from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {fileURLToPath} from 'url';
import {inflateSync} from 'zlib';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REMOTION_CLI = path.join(ROOT_DIR, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
const STEP_TIMEOUT_MS = 300_000;
// Khung trống hoặc chỉ có nền thì gần như mọi điểm ảnh trùng màu với góc trên trái.
const MIN_CONTENT_RATIO = 0.002;

const CASES = [
  {id: 'VariationTablePolyFastCalc', frame: 200, width: 1920, height: 1080},
  {id: 'ThermoCarnotCycle', frame: 200, width: 1920, height: 1080},
  {id: 'VerticalPythagoreShorts', frame: 150, width: 1080, height: 1920},
];

function runRemotion(args) {
  const result = spawnSync(process.execPath, [REMOTION_CLI, ...args], {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    timeout: STEP_TIMEOUT_MS,
  });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    const output = `${result.stdout}${result.stderr}`.trim().split('\n').slice(-15).join('\n');
    throw new Error(`remotion ${args[0]} thoát với mã ${result.status}\n${output}`);
  }
}

/** Đọc PNG 8 bit không xen kẽ (định dạng Remotion xuất ra) thành mảng điểm ảnh. */
export function decodePng(buffer) {
  if (buffer.toString('latin1', 1, 4) !== 'PNG') {
    throw new Error('Tệp xuất ra không phải PNG');
  }
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  const channels = {2: 3, 6: 4}[buffer[25]];
  if (buffer[24] !== 8 || !channels || buffer[28] !== 0) {
    throw new Error('Định dạng PNG ngoài dự kiến');
  }
  const chunks = [];
  for (let offset = 8; offset < buffer.length; ) {
    const length = buffer.readUInt32BE(offset);
    if (buffer.toString('latin1', offset + 4, offset + 8) === 'IDAT') {
      chunks.push(buffer.subarray(offset + 8, offset + 8 + length));
    }
    offset += length + 12;
  }
  const raw = inflateSync(Buffer.concat(chunks));
  const stride = width * channels;
  const pixels = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x++) {
      const at = y * stride + x;
      const left = x >= channels ? pixels[at - channels] : 0;
      const up = y > 0 ? pixels[at - stride] : 0;
      const upLeft = x >= channels && y > 0 ? pixels[at - stride - channels] : 0;
      let predicted = 0;
      if (filter === 1) {
        predicted = left;
      } else if (filter === 2) {
        predicted = up;
      } else if (filter === 3) {
        predicted = (left + up) >> 1;
      } else if (filter === 4) {
        const estimate = left + up - upLeft;
        const [dLeft, dUp, dUpLeft] = [left, up, upLeft].map((v) => Math.abs(estimate - v));
        predicted = dLeft <= dUp && dLeft <= dUpLeft ? left : dUp <= dUpLeft ? up : upLeft;
      }
      pixels[at] = raw[y * (stride + 1) + 1 + x] + predicted;
    }
  }
  return {width, height, channels, pixels};
}

/** Tỷ lệ điểm ảnh khác rõ với màu nền ở góc trên trái. */
export function measureContentRatio({width, height, channels, pixels}) {
  let different = 0;
  for (let at = 0; at < pixels.length; at += channels) {
    const distance =
      Math.abs(pixels[at] - pixels[0]) +
      Math.abs(pixels[at + 1] - pixels[1]) +
      Math.abs(pixels[at + 2] - pixels[2]);
    if (distance > 90) {
      different++;
    }
  }
  return different / (width * height);
}

function verifyCase(serveDir, outDir, {id, frame, width, height}) {
  const output = path.join(outDir, `${id}.png`);
  runRemotion(['still', serveDir, id, output, `--frame=${frame}`, '--scale=1', '--image-format=png']);
  const image = decodePng(fs.readFileSync(output));
  if (image.width !== width || image.height !== height) {
    throw new Error(`Kích thước ${image.width}×${image.height}, cần ${width}×${height}`);
  }
  const ratio = measureContentRatio(image);
  if (ratio < MIN_CONTENT_RATIO) {
    throw new Error(`Khung hình gần như trống (${(ratio * 100).toFixed(3)}% điểm ảnh có nội dung)`);
  }
  return `${width}×${height}, ${(ratio * 100).toFixed(1)}% điểm ảnh có nội dung`;
}

function main() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'remotion-verify-export-'));
  const outDir = process.argv[2] ? path.resolve(process.argv[2]) : tempDir;
  const serveDir = path.join(tempDir, 'bundle');
  let failures = 0;
  try {
    fs.mkdirSync(outDir, {recursive: true});
    runRemotion(['bundle', 'src/index.ts', `--out-dir=${serveDir}`, '--bundle-cache=false']);
    console.log('✔ Gộp mã src/index.ts');
    for (const testCase of CASES) {
      try {
        console.log(`✔ ${testCase.id}: ${verifyCase(serveDir, outDir, testCase)}`);
      } catch (error) {
        failures++;
        console.error(`✖ ${testCase.id}: ${error.message}`);
      }
    }
  } catch (error) {
    failures++;
    console.error(`✖ Không gộp được mã: ${error.message}`);
  } finally {
    fs.rmSync(tempDir, {recursive: true, force: true});
  }
  console.log(failures === 0 ? 'Cổng xuất video: ĐẠT' : `Cổng xuất video: HỎNG (${failures} lỗi)`);
  process.exitCode = failures === 0 ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
