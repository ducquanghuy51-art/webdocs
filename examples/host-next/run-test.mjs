// Thử một dự án tách biệt dùng mdx-books (M3b): đóng gói, cài, đăng sách, build, chạy, dò bằng HTTP.
// Chạy: npm run test:host (ở gốc dự án). Cần mạng (cài Next.js). Chỉ ghi vào thư mục tạm của hệ điều hành.
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PORT = Number(process.env.HOST_TEST_PORT ?? 3987);
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = mkdtempSync(path.join(tmpdir(), "mdx-books-host-"));
const app = path.join(tmp, "app");
const store = path.join(tmp, "store");
let server;

const results = [];
function step(name) {
  console.log(`\n== ${name}`);
}
function pass(name) {
  results.push(name);
  console.log(`  ok: ${name}`);
}
function cleanup() {
  try {
    if (server?.pid) {
      // Trên Windows, kill() không tắt tiến trình con: dùng taskkill cho cả cây.
      if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
      else server.kill();
    }
  } catch {}
  if (process.env.HOST_TEST_KEEP) {
    console.log(`  (giữ lại thư mục tạm để xem: ${tmp})`);
    return;
  }
  try {
    rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  } catch (error) {
    console.log(`  (không dọn hết được ${tmp}: ${error.message})`);
  }
}
function fail(message) {
  console.error(`\nTHẤT BẠI: ${message}`);
  console.error(`Đã đạt: ${results.length} bước. Dừng ở bước trên.`);
  cleanup();
  process.exit(1);
}
function run(label, command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", shell: process.platform === "win32" && command === "npm", ...options });
  if (result.status !== 0) {
    console.error((result.stdout ?? "").slice(-1500));
    console.error((result.stderr ?? "").slice(-2500));
    fail(`${label} (mã thoát ${result.status})`);
  }
  return result.stdout ?? "";
}
function expect(condition, message) {
  if (!condition) fail(message);
}

async function get(pathname, { cookie, headers, follow } = {}) {
  const response = await fetch(`${BASE}${pathname}`, { headers: { ...(cookie ? { cookie } : {}), ...headers }, redirect: follow ? "follow" : "manual" });
  return { status: response.status, type: response.headers.get("content-type") ?? "", text: await response.text() };
}

try {
  const version = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")).version;

  step("1. Đóng gói thư viện");
  run("npm run pack:lib", "npm", ["run", "pack:lib"], { cwd: root });
  const tgz = path.join(root, ".pack", `mdx-books-${version}.tgz`);
  expect(existsSync(tgz), `không thấy ${tgz}`);
  pass(`đã có mdx-books-${version}.tgz`);

  step("2. Chép dự án mẫu ra thư mục tạm và cài gói");
  cpSync(path.join(root, "examples", "host-next"), app, {
    recursive: true,
    filter: (source) => !/node_modules|\.next|run-test\.mjs$/.test(source),
  });
  cpSync(tgz, path.join(app, "mdx-books.tgz"));
  run("npm install", "npm", ["install", "--no-audit", "--no-fund"], { cwd: app });
  pass("đã cài mdx-books, next, react vào thư mục tạm");

  step("3. Đăng sách mẫu bằng lệnh đã cài");
  const cli = path.join(app, "node_modules", "mdx-books", "dist", "compiler", "cli.js");
  expect(existsSync(cli), "gói đã cài không có lệnh mdx-books");
  run("mdx-books publish", process.execPath, [cli, "publish", path.join(root, "books", "calculus-intro"), store, "host-test"], { cwd: app });
  const cover = JSON.parse(readFileSync(path.join(store, "calculus-intro", "versions", "r1", "book.json"), "utf8")).cover?.file;
  expect(typeof cover === "string", "sách mẫu không có ảnh bìa");
  // Sách thứ hai có mô phỏng; không khai `preview` nên mọi bài đều khóa (khách bị từ chối, người mua đọc được).
  run("mdx-books publish (sách có mô phỏng)", process.execPath, [cli, "publish", path.join(root, "books", "block-samples"), store], { cwd: app });
  // Sách kiểm thử đầy đủ: chương 1 đọc thử, các chương khác khóa.
  run("mdx-books publish (sách kiểm thử đầy đủ)", process.execPath, [cli, "publish", path.join(root, "books", "calculus-models"), store], { cwd: app });
  // Sách dùng giao diện modern (M7 nhóm 2).
  run("mdx-books publish (sách mẫu modern)", process.execPath, [cli, "publish", path.join(root, "books", "modern-sample"), store], { cwd: app });
  // Sách dùng giao diện notebook (M8 nhóm 2).
  run("mdx-books publish (sách mẫu notebook)", process.execPath, [cli, "publish", path.join(root, "books", "notebook-sample"), store], { cwd: app });
  pass("đã đăng r1 vào thư mục tạm (sách mẫu, sách thử khối, sách kiểm thử đầy đủ, sách mẫu modern và notebook)");

  step("4. next build");
  const env = { ...process.env, MDX_PUBLISHED_DIR: store, NEXT_TELEMETRY_DISABLED: "1" };
  run("next build", process.execPath, [path.join(app, "node_modules", "next", "dist", "bin", "next"), "build"], { cwd: app, env });
  pass("next build thành công");

  step("5. next start và dò bằng HTTP");
  server = spawn(process.execPath, [path.join(app, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    cwd: app,
    env,
    stdio: "ignore",
  });
  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) {
    await new Promise((r) => setTimeout(r, 500));
    try {
      // Máy chủ đã trả lời (kể cả lỗi) là đã lên; các bước dò bên dưới tự kiểm nội dung.
      await fetch(`${BASE}/`);
      ready = true;
    } catch {}
  }
  expect(ready, "máy chủ không lên sau 30 giây");
  pass("máy chủ đã chạy");

  // Đoạn chữ đặc trưng của bài khóa "difference-quotient" (chương 2): không có ở bài đọc thử.
  const secret = "cát tuyến đi qua hai điểm";
  const guest = "as=guest";
  const buyer = "as=buyer";

  const home = await get("/", { cookie: guest });
  expect(home.status === 200 && home.text.includes("Giải tích nhập môn"), "trang chủ không liệt kê sách đã đăng");
  pass("trang chủ liệt kê sách");

  const book = await get("/calculus-intro", { cookie: guest });
  expect(book.status === 200 && (book.text.match(/lock-label/g) ?? []).length >= 1, "trang sách của khách phải có nhãn Khóa");
  pass("khách: trang sách có nhãn Khóa");

  const free = await get("/calculus-intro/limit-idea", { cookie: guest });
  expect(free.status === 200 && !free.text.includes("lock-card") && free.text.includes("Khái niệm tiến tới vô cùng nhỏ"), "khách phải đọc được bài đọc thử");
  pass("khách: đọc được bài đọc thử");

  const modern = await get("/modern-sample/slope", { cookie: guest });
  expect(modern.status === 200 && modern.text.includes('data-style="modern"') && !modern.text.includes('data-style="classic"'), "bài của sách modern phải nằm trong vùng giao diện modern");
  expect(free.text.includes('data-style="classic"') && !free.text.includes('data-style="modern"'), "bài của sách classic phải nằm trong vùng giao diện classic");
  const notebook = await get("/notebook-sample/constant", { cookie: guest });
  expect(notebook.status === 200 && notebook.text.includes('data-style="notebook"') && !notebook.text.includes('data-style="classic"'), "bài của sách notebook phải nằm trong vùng giao diện notebook");
  pass("web dùng gói tự áp đúng giao diện của từng cuốn");

  const locked = await get("/calculus-intro/difference-quotient", { cookie: guest });
  expect(locked.status === 200 && locked.text.includes("lock-card"), "khách phải thấy màn hình khóa ở bài khóa");
  expect(!locked.text.includes(secret) && !locked.text.includes("Tỉ số sai phân"), "TRANG HTML của bài khóa lộ nội dung cho khách");
  pass("khách: bài khóa hiện màn hình khóa, HTML không có nội dung");

  // Cách trình duyệt của Next.js xin dữ liệu trang khi chuyển trang: tiêu đề RSC và tham số _rsc.
  const flight = await get("/calculus-intro/difference-quotient?_rsc=probe", { cookie: guest, headers: { RSC: "1" }, follow: true });
  expect(flight.status === 200 && flight.type.includes("text/x-component"), `không lấy được dữ liệu trang RSC để dò (mã ${flight.status}, loại ${flight.type})`);
  for (const needle of [secret, "Tỉ số sai phân"]) {
    const at = flight.text.indexOf(needle);
    expect(flight.status === 200 && at < 0, `DỮ LIỆU TRANG (RSC) của bài khóa lộ nội dung cho khách (mã ${flight.status}, loại ${flight.type}, "${needle}" ở vị trí ${at}: ${flight.text.slice(Math.max(0, at - 80), at + 80).replace(/\s+/g, " ")})`);
  }
  pass("khách: dữ liệu trang (RSC) của bài khóa không có nội dung");

  const bought = await get("/calculus-intro/difference-quotient", { cookie: buyer });
  expect(bought.status === 200 && bought.text.includes(secret) && !bought.text.includes("lock-card"), "người đã mua phải đọc đủ bài khóa");
  pass("người đã mua: đọc đủ bài khóa");

  // ---- Tìm kiếm ----
  const enc = encodeURIComponent;
  const searchPage = (q, cookie) => get(`/calculus-intro/search?q=${enc(q)}`, { cookie });
  /** Phần kết quả của trang (từ thẻ section đến hết), với từ khóa thay bằng Q để so sánh hai truy vấn khác nhau. */
  const resultsOf = (page, q) => {
    const match = /<section data-block="search-results"[\s\S]*?<\/section>/.exec(page.text);
    return match ? match[0].split(q.replace(/&/g, "&amp;")).join("Q") : null;
  };

  // Từ khóa lấy từ phần ĐẦU của một câu chỉ có ở bài khóa; phần SAU câu ("đi qua hai điểm", "hoành độ") không được lộ.
  const prefixQuery = "he so goc cua cat tuyen";
  const guestSearch = await searchPage(prefixQuery, guest);
  expect(guestSearch.status === 200, `trang tìm kiếm của khách phải mở được (nhận ${guestSearch.status})`);
  expect(!guestSearch.text.includes("đi qua hai điểm") && !guestSearch.text.includes("hoành độ"), "TRANG TÌM KIẾM của khách lộ nội dung bài khóa");
  expect(guestSearch.text.includes("Không tìm thấy kết quả"), "khách tìm câu chỉ có ở bài khóa phải thấy không có kết quả");
  const nonsense = "qqqq zzzz xxxx";
  const nonsensePage = await searchPage(nonsense, guest);
  expect(resultsOf(guestSearch, prefixQuery) !== null && resultsOf(guestSearch, prefixQuery) === resultsOf(nonsensePage, nonsense), "kết quả của khách cho từ khóa có trong bài khóa phải GIỐNG HỆT từ khóa vô nghĩa");
  pass("khách: tìm câu chỉ có ở bài khóa ra rỗng, giống hệt từ vô nghĩa");

  const guestFlight = await get(`/calculus-intro/search?q=${enc(prefixQuery)}&_rsc=probe`, { cookie: guest, headers: { RSC: "1" }, follow: true });
  expect(guestFlight.status === 200 && guestFlight.type.includes("text/x-component"), "không lấy được dữ liệu trang RSC của trang tìm kiếm để dò");
  expect(!guestFlight.text.includes("đi qua hai điểm") && !guestFlight.text.includes("hoành độ"), "DỮ LIỆU TRANG (RSC) của trang tìm kiếm lộ nội dung bài khóa");
  pass("khách: dữ liệu trang (RSC) của trang tìm kiếm không có nội dung bài khóa");

  const buyerSearch = await searchPage(prefixQuery, buyer);
  expect(buyerSearch.status === 200 && buyerSearch.text.includes("<mark>") && buyerSearch.text.includes("Từ cát tuyến đến tiếp tuyến") && buyerSearch.text.includes("hoành độ"), "người đã mua phải thấy kết quả đúng đoạn, chữ khớp được tô sáng");
  pass("người đã mua: tìm ra đoạn của bài khóa, chữ khớp được tô sáng");

  const loose = await searchPage("dao ham", buyer);
  const exact = await searchPage("đạo hàm", buyer);
  const count = (page) => Number(/(\d+) kết quả/.exec(page.text)?.[1] ?? 0);
  expect(count(loose) > 0 && count(exact) > 0 && count(loose) >= count(exact), `tìm không dấu phải ra không ít hơn tìm có dấu (không dấu ${count(loose)}, có dấu ${count(exact)})`);
  pass("tìm không dấu ra cả kết quả có dấu");

  const invalid = await searchPage("a", guest);
  expect(invalid.status === 200 && invalid.text.includes("Nhập ít nhất 2 ký tự."), "truy vấn 1 ký tự phải hiện câu báo");
  pass("truy vấn sai hiện câu báo");

  const link = /href="(\/calculus-intro\/[a-z-]+#[a-z0-9-]+)"/.exec(buyerSearch.text) ?? /href="(\/calculus-intro\/[a-z-]+#[a-z0-9-]+)"/.exec(exact.text);
  expect(link, "kết quả phải có liên kết tới đúng khối (có #)");
  const [target, hash] = link[1].split("#");
  const targetPage = await get(target, { cookie: buyer });
  expect(targetPage.status === 200 && targetPage.text.includes(`id="${hash}"`), `liên kết kết quả phải tới trang có khối ${hash} (${target})`);
  pass("liên kết của kết quả tới đúng khối ở trang bài");

  const missing = await get(`/khong-co/search?q=${enc("dao ham")}`, { cookie: buyer });
  expect(missing.status === 200 && missing.text.includes("Không tìm thấy sách này.") && !missing.text.includes("<mark>"), "tìm trong sách không có phải báo không có sách");
  pass("tìm trong sách không tồn tại không lộ gì");

  // ---- Mô phỏng ----
  const simBase = "/block-samples/sample-simulations";
  const buyerSim = await get(simBase, { cookie: buyer });
  const frames = [...buyerSim.text.matchAll(/<iframe[^>]*>/g)].map((m) => m[0]);
  expect(buyerSim.status === 200 && frames.length === 3, `trang bài mô phỏng của người mua phải có đúng 3 khung (có ${frames.length})`);
  expect(frames.every((tag) => tag.includes('sandbox="allow-scripts"')) && !buyerSim.text.includes("allow-same-origin"), "mọi khung mô phỏng phải là sandbox=\"allow-scripts\" và không có allow-same-origin");
  expect(frames.every((tag) => tag.includes('referrerPolicy="no-referrer"') && tag.includes('allow=""')), "khung mô phỏng phải có referrerPolicy và allow rỗng");
  pass("người mua: trang bài có 3 khung sandbox=allow-scripts, không allow-same-origin");

  const simUrls = frames.map((tag) => /src="([^"]+)"/.exec(tag)[1].replaceAll("&amp;", "&"));
  const guestSim = await get(simBase, { cookie: guest });
  expect(guestSim.status === 200 && guestSim.text.includes("lock-card") && !guestSim.text.includes("<iframe") && !guestSim.text.includes("Chu kỳ của con lắc nhỏ"), "khách: bài có mô phỏng phải hiện màn hình khóa, không có khung, không có chú thích của bài");
  for (const url of simUrls) {
    const asGuest = await fetch(`${BASE}${url}`, { headers: { cookie: guest } });
    const body = await asGuest.text();
    expect(asGuest.status === 403 && !body.includes("<canvas") && !body.includes("<script"), `khách phải bị từ chối khi lấy mô phỏng (nhận ${asGuest.status})`);
  }
  pass("khách: bài khóa hiện màn hình khóa; địa chỉ mô phỏng trả 403, không có nội dung");

  for (const url of simUrls) {
    const asBuyer = await fetch(`${BASE}${url}`, { headers: { cookie: buyer } });
    const csp = asBuyer.headers.get("content-security-policy") ?? "";
    expect(asBuyer.status === 200 && (asBuyer.headers.get("content-type") ?? "").startsWith("text/html"), `người mua phải lấy được mô phỏng (nhận ${asBuyer.status})`);
    expect(csp.startsWith("sandbox allow-scripts;") && csp.includes("connect-src 'none'") && csp.includes("default-src 'none'") && !csp.includes("unsafe-eval") && !csp.includes("allow-same-origin"), `thiếu tiêu đề bảo mật Content-Security-Policy đúng (nhận: ${csp})`);
    expect(asBuyer.headers.get("x-content-type-options") === "nosniff" && asBuyer.headers.get("referrer-policy") === "no-referrer", "thiếu nosniff hoặc no-referrer");
    expect((asBuyer.headers.get("cache-control") ?? "").includes("no-store"), "mô phỏng của bài khóa phải private, no-store");
    expect((await asBuyer.text()).includes("<script"), "nội dung mô phỏng không đúng");
  }
  pass("người mua: lấy được mô phỏng, đủ tiêu đề bảo mật (sandbox, connect-src none, nosniff, no-referrer, no-store)");

  // Mô phỏng thứ ba viết bằng TypeScript (parabola.sim.ts), do compiler gom cùng fastcalc.js thành một file HTML.
  const bundled = await fetch(`${BASE}${simUrls[2]}`, { headers: { cookie: buyer } });
  const bundledHtml = await bundled.text();
  expect(bundled.status === 200 && bundledHtml.startsWith("<!doctype html>") && bundledHtml.includes('<div id="root">') && bundledHtml.includes("parabola") && !/<script[^>]*\ssrc=/.test(bundledHtml), "mô phỏng đã gom (*.sim.ts) phải là một HTML tự đủ, có mã của parabol, không nạp script ngoài");
  pass(`người mua: mô phỏng viết bằng TypeScript đã gom thành một HTML tự đủ (${Math.round(bundledHtml.length / 1024)} KB)`);

  // Phân tử nước 3D (3Dmol.js gom trong mô phỏng): khách bị chặn, người mua lấy được kèm đủ tiêu đề bảo mật.
  const moleculePage = await get("/block-samples/sample-3d-molecules", { cookie: buyer });
  const moleculeUrl = /<iframe[^>]*\ssrc="([^"]+)"/.exec(moleculePage.text)?.[1].replaceAll("&amp;", "&");
  expect(moleculePage.status === 200 && moleculeUrl && moleculePage.text.includes('sandbox="allow-scripts"'), "bài 3D và phân tử của người mua phải có khung sandbox");
  const moleculeBuyer = await fetch(`${BASE}${moleculeUrl}`, { headers: { cookie: buyer } });
  const moleculeCsp = moleculeBuyer.headers.get("content-security-policy") ?? "";
  const moleculeHtml = await moleculeBuyer.text();
  expect(moleculeBuyer.status === 200 && moleculeCsp.startsWith("sandbox allow-scripts;") && moleculeCsp.includes("connect-src 'none'") && moleculeHtml.length > 100_000 && moleculeHtml.length < 2 * 1024 * 1024, "mô phỏng phân tử phải trả 200 kèm tiêu đề bảo mật, cỡ trong giới hạn");
  const moleculeGuest = await fetch(`${BASE}${moleculeUrl}`, { headers: { cookie: guest } });
  expect(moleculeGuest.status === 403 && !(await moleculeGuest.text()).includes("<script"), "khách phải bị từ chối khi lấy mô phỏng phân tử");
  pass(`phân tử nước 3D: người mua lấy được (${Math.round(moleculeHtml.length / 1024)} KB, đủ tiêu đề bảo mật), khách bị 403`);

  const simQuery = (extra) => `/api/simulation?${new URLSearchParams({ book: "block-samples", lesson: "sample-simulations", ...extra })}`;
  const file = /file=([0-9a-f]{32}\.html)/.exec(simUrls[0])[1];
  for (const probe of [simQuery({ file: "../book.json" }), simQuery({ file: "pendulum.html" }), simQuery({ file: `${"b".repeat(32)}.html` }), simQuery({ file, lesson: "sample-images" }), simQuery({ file, lesson: "../x" }), simQuery({ file, book: "khong-co" })]) {
    const response = await get(probe, { cookie: buyer });
    expect(response.status === 404, `đường dò mô phỏng phải báo không có: ${probe} (nhận ${response.status})`);
  }
  pass("đường dò mô phỏng lạ (tên lạ, bài khác, sách khác, ..) đều báo không có");

  // ---- Âm thanh và video ----
  const mediaPage = "/block-samples/sample-media";
  const videoId = "WUvTyaaNkzM";
  const buyerMedia = await get(mediaPage, { cookie: buyer });
  const audioTag = /<audio [^>]*>/.exec(buyerMedia.text)?.[0] ?? "";
  expect(buyerMedia.status === 200 && audioTag.includes("controls") && audioTag.includes('preload="none"'), "người mua: bài phải có <audio controls preload=\"none\">");
  expect(buyerMedia.text.includes('<details data-part="player">') && !buyerMedia.text.includes('<details data-part="player" open'), "video phải nằm trong <details> đóng (chỉ tải khi bấm)");
  // Mở trang chưa bấm thì KHÔNG được có khung nào (không gửi yêu cầu nào tới YouTube); khung chỉ được dựng khi bấm.
  expect(!buyerMedia.text.includes("<iframe") && !buyerMedia.text.includes("allow-top-navigation"), "trang chưa bấm Xem video thì không được có <iframe> của nhà cung cấp");
  expect(buyerMedia.text.includes("Xem trên YouTube"), "thiếu liên kết dự phòng tới YouTube");
  pass("người mua: <audio controls preload=none>, video trong <details> đóng và chưa có khung nào (chưa gửi gì cho YouTube)");

  const guestMedia = await get(mediaPage, { cookie: guest });
  const guestMediaFlight = await get(`${mediaPage}?_rsc=probe`, { cookie: guest, headers: { RSC: "1" }, follow: true });
  expect(guestMedia.status === 200 && guestMedia.text.includes("lock-card") && !guestMedia.text.includes(videoId) && !guestMedia.text.includes("<audio"), "khách: bài khóa không được lộ mã video hay âm thanh trong HTML");
  expect(guestMediaFlight.status === 200 && guestMediaFlight.type.includes("text/x-component") && !guestMediaFlight.text.includes(videoId), "khách: dữ liệu trang (RSC) của bài khóa lộ mã video");
  pass("khách: bài khóa không có mã video, không có <audio> (HTML và dữ liệu RSC)");

  const audioUrl = /src="([^"]+)"/.exec(audioTag)[1].replaceAll("&amp;", "&");
  const asGuestAudio = await fetch(`${BASE}${audioUrl}`, { headers: { cookie: guest, range: "bytes=0-99" } });
  expect(asGuestAudio.status === 403, `khách phải bị từ chối khi lấy âm thanh (nhận ${asGuestAudio.status})`);
  pass("khách: địa chỉ âm thanh trả 403");

  const wholeAudio = await fetch(`${BASE}${audioUrl}`, { headers: { cookie: buyer } });
  const wholeBytes = Buffer.from(await wholeAudio.arrayBuffer());
  expect(wholeAudio.status === 200 && wholeAudio.headers.get("content-type") === "audio/wav" && wholeAudio.headers.get("accept-ranges") === "bytes" && wholeAudio.headers.get("x-content-type-options") === "nosniff", "người mua: âm thanh phải 200, audio/wav, Accept-Ranges, nosniff");
  expect(wholeBytes.length > 1000 && wholeBytes.toString("latin1", 0, 4) === "RIFF" && (wholeAudio.headers.get("cache-control") ?? "").includes("no-store") && (wholeAudio.headers.get("cache-control") ?? "").includes("no-transform") && !wholeAudio.headers.get("content-encoding"), `người mua: nội dung âm thanh sai (RIFF, no-store, no-transform, không nén): ${wholeBytes.length} byte, cache-control=${wholeAudio.headers.get("cache-control")}, content-encoding=${wholeAudio.headers.get("content-encoding")}, content-length=${wholeAudio.headers.get("content-length")}`);
  const part = await fetch(`${BASE}${audioUrl}`, { headers: { cookie: buyer, range: "bytes=0-99" } });
  const partBytes = Buffer.from(await part.arrayBuffer());
  expect(part.status === 206 && partBytes.length === 100 && part.headers.get("content-range") === `bytes 0-99/${wholeBytes.length}` && partBytes.equals(wholeBytes.subarray(0, 100)), `Range bytes=0-99 phải trả 206, đúng 100 byte, Content-Range đúng (nhận ${part.status}, ${partBytes.length} byte, ${part.headers.get("content-range")})`);
  const tail = await fetch(`${BASE}${audioUrl}`, { headers: { cookie: buyer, range: "bytes=-50" } });
  expect(tail.status === 206 && Buffer.from(await tail.arrayBuffer()).equals(wholeBytes.subarray(wholeBytes.length - 50)), "Range bytes=-50 phải trả 50 byte cuối");
  const beyond = await fetch(`${BASE}${audioUrl}`, { headers: { cookie: buyer, range: "bytes=99999999-" } });
  expect(beyond.status === 416 && beyond.headers.get("content-range") === `bytes */${wholeBytes.length}`, `Range vượt cỡ phải trả 416 (nhận ${beyond.status})`);
  pass("người mua: âm thanh 200 đủ tiêu đề; Range trả 206 đúng đoạn, 416 khi vượt cỡ");

  const mediaQuery = (extra) => `/api/media?${new URLSearchParams({ book: "block-samples", lesson: "sample-media", ...extra })}`;
  const audioFile = /file=([0-9a-f]{32}\.wav)/.exec(audioUrl)[1];
  for (const probe of [mediaQuery({ file: "../book.json" }), mediaQuery({ file: "tone.wav" }), mediaQuery({ file: audioFile.replace(".wav", ".mp3") }), mediaQuery({ file: audioFile, lesson: "sample-images" }), mediaQuery({ file: audioFile, lesson: "../x" }), mediaQuery({ file: audioFile, book: "khong-co" })]) {
    const response = await get(probe, { cookie: buyer });
    expect(response.status === 404, `đường dò âm thanh phải báo không có: ${probe} (nhận ${response.status})`);
  }
  pass("đường dò âm thanh lạ đều báo không có");
  const image = await fetch(`${BASE}/api/asset?${new URLSearchParams({ book: "calculus-intro", file: cover })}`, { headers: { cookie: guest } });
  expect(image.status === 200 && (image.headers.get("content-type") ?? "").startsWith("image/"), "khách phải xem được ảnh bìa");
  pass("khách: ảnh bìa xem được");

  const lockedImage = await get(`/api/asset?${new URLSearchParams({ book: "calculus-intro", lesson: "difference-quotient", file: cover })}`, { cookie: guest });
  expect(lockedImage.status === 403, `ảnh gắn với bài khóa phải bị từ chối với khách (nhận ${lockedImage.status})`);
  pass("khách: ảnh của bài khóa bị từ chối");

  for (const probe of [
    `/api/asset?${new URLSearchParams({ book: "calculus-intro", file: "../book.json" })}`,
    `/api/asset?${new URLSearchParams({ book: "..", file: cover })}`,
    `/api/asset?${new URLSearchParams({ book: "calculus-intro", lesson: "khong-co", file: cover })}`,
  ]) {
    const response = await get(probe, { cookie: buyer });
    expect(response.status === 404, `đường dò phải báo không có: ${probe} (nhận ${response.status})`);
  }
  pass("đường dò lạ đều báo không có");

  // ---- Sách kiểm thử đầy đủ (calculus-models) ----
  const models = "/calculus-models";
  const modelsFree = await get(`${models}/limit-idea`, { cookie: guest });
  expect(modelsFree.status === 200 && !modelsFree.text.includes("lock-card") && modelsFree.text.includes("Giới hạn của hàm số"), "sách kiểm thử: khách đọc được bài đọc thử limit-idea");
  const modelsPreface = await get(`${models}/preface`, { cookie: guest });
  expect(modelsPreface.status === 200 && !modelsPreface.text.includes("lock-card"), "sách kiểm thử: khách đọc được Lời nói đầu");
  for (const lesson of ["tangent-line", "pendulum", "glossary"]) {
    const page = await get(`${models}/${lesson}`, { cookie: guest });
    expect(page.status === 200 && page.text.includes("lock-card") && !page.text.includes("<iframe") && !page.text.includes("Chu kỳ của con lắc nhỏ") && !page.text.includes("Độ dốc của một đường thẳng"), `sách kiểm thử: khách phải thấy màn hình khóa ở ${lesson}, không lộ nội dung`);
  }
  pass("sách kiểm thử: khách đọc được chương 1 và Lời nói đầu; bài khóa chỉ hiện màn hình khóa");

  const framesOf = async (lesson) => [...(await get(`${models}/${lesson}`, { cookie: buyer })).text.matchAll(/<iframe[^>]*>/g)].map((m) => m[0]);
  const pendulumFrames = await framesOf("pendulum");
  expect(pendulumFrames.length === 2 && pendulumFrames.every((tag) => tag.includes('sandbox="allow-scripts"')), "sách kiểm thử: bài con lắc của người mua có đúng 2 khung sandbox");
  const modelUrls = [...pendulumFrames, ...(await framesOf("tangent-line")), ...(await framesOf("molecules-solids"))].map((tag) => /src="([^"]+)"/.exec(tag)[1].replaceAll("&amp;", "&"));
  expect(modelUrls.length === 5, `sách kiểm thử phải có 5 mô phỏng (có ${modelUrls.length})`);
  for (const url of modelUrls) {
    const asGuest = await fetch(`${BASE}${url}`, { headers: { cookie: guest } });
    expect(asGuest.status === 403 && !(await asGuest.text()).includes("<script"), `sách kiểm thử: khách phải bị từ chối mô phỏng (nhận ${asGuest.status})`);
    const asBuyer = await fetch(`${BASE}${url}`, { headers: { cookie: buyer } });
    const csp = asBuyer.headers.get("content-security-policy") ?? "";
    expect(asBuyer.status === 200 && csp.startsWith("sandbox allow-scripts;") && csp.includes("connect-src 'none'"), `sách kiểm thử: người mua phải lấy được mô phỏng kèm tiêu đề bảo mật (nhận ${asBuyer.status})`);
  }
  pass("sách kiểm thử: 5 mô phỏng (HTML, fastcalc, 3Dmol, fastgeo, thử tấn công): khách 403, người mua 200 kèm tiêu đề bảo mật");

  const sound = await get(`${models}/sound-waves`, { cookie: buyer });
  const modelsAudio = /<audio[^>]*\ssrc="([^"]+)"/.exec(sound.text)?.[1].replaceAll("&amp;", "&");
  expect(sound.status === 200 && modelsAudio, "sách kiểm thử: bài sóng âm của người mua phải có âm thanh");
  expect((await fetch(`${BASE}${modelsAudio}`, { headers: { cookie: guest } })).status === 403, "sách kiểm thử: khách bị từ chối âm thanh");
  expect((await fetch(`${BASE}${modelsAudio}`, { headers: { cookie: buyer } })).status === 200, "sách kiểm thử: người mua lấy được âm thanh");
  const guestSound = await get(`${models}/sound-waves`, { cookie: guest });
  expect(!guestSound.text.includes("WUvTyaaNkzM") && !sound.text.includes("youtube.com/embed"), "sách kiểm thử: khách không thấy mã video; người mua chưa có khung YouTube khi chưa bấm");
  pass("sách kiểm thử: âm thanh khách 403, người mua 200; khách không thấy mã video; video chưa tải khung khi chưa bấm");

  const modelsSearch = (q, cookie) => get(`${models}/search?q=${enc(q)}`, { cookie });
  const buyerPlain = await modelsSearch("thuong sai phan", buyer);
  const buyerMarks = await modelsSearch("thương sai phân", buyer);
  expect(buyerPlain.text.includes("<mark>") && buyerPlain.text.includes(`${models}/tangent-line`), "sách kiểm thử: người mua tìm không dấu ra bài tiếp tuyến");
  expect(buyerMarks.text.includes("<mark>") && buyerMarks.text.includes(`${models}/tangent-line`), "sách kiểm thử: người mua tìm có dấu ra bài tiếp tuyến");
  const guestSecret = await modelsSearch("thuong sai phan", guest);
  expect(guestSecret.status === 200 && !guestSecret.text.includes("<mark>") && !guestSecret.text.includes(`${models}/tangent-line`), "sách kiểm thử: khách tìm cụm chỉ có ở bài khóa không ra gì");
  pass("sách kiểm thử: tìm có dấu và không dấu ra bài đúng cho người mua; khách không lộ gì");

  console.log(`\nĐẠT: ${results.length} bước.`);
  cleanup();
  process.exit(0);
} catch (error) {
  fail(error instanceof Error ? error.stack ?? error.message : String(error));
}