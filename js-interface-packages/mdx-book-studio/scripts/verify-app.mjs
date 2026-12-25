// Mở bản build bằng Chromium: mọi trang chính phải có nội dung; mọi sách và mọi bài phải mở được, không yêu cầu nào hỏng.
// Chạy sau `npm run build`. Đặt AUDIT_URL để kiểm một máy chủ đang chạy sẵn (ví dụ bản dev).
import { loadPlaywright, startPreview } from "./lib/preview-browser.mjs";

const MIN_TEXT = 200;
const ROUTES = [
  "/",
  "/#/templates",
  "/#/components",
  "/#/catalog",
  "/?audit=geometry&scope=templates",
  "/?audit=geometry&scope=domains",
  "/?audit=geometry&scope=primitives",
];

const playwright = loadPlaywright();
if (!playwright) {
  console.error("✖ Máy chưa có Playwright nên không mở được bản build.");
  process.exit(1);
}

const server = process.env.AUDIT_URL ? null : await startPreview();
const baseUrl = process.env.AUDIT_URL || server.url;
const browser = await playwright.chromium.launch();
const failures = [];
const loaded = { image: 0, audio: 0, simulation: 0 };
try {
  const page = await browser.newPage();
  let where = "";
  page.on("pageerror", (error) => failures.push(`${where}: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) failures.push(`${where}: HTTP ${response.status()} ${response.url()}`);
  });

  /** Mở như người đọc gõ địa chỉ mới, để hai địa chỉ chỉ khác phần `#` vẫn tải lại trang. */
  const open = async (route) => {
    where = route;
    await page.goto("about:blank");
    await page.goto(baseUrl + route, { waitUntil: "networkidle" });
  };

  const textOf = (selector) => page.evaluate((s) => document.querySelector(s)?.innerText ?? "", selector);

  for (const route of ROUTES) {
    await open(route);
    const { length } = (await textOf("#root")).trim();
    if (length < MIN_TEXT) failures.push(`${route}: trang chỉ có ${length} ký tự`);
    console.log(`${route}: ${length} ký tự`);
  }

  const { entries } = await (await fetch(`${baseUrl}/api/library`)).json();
  if (entries.length === 0) failures.push("Thư viện không có sách nào.");
  let lessons = 0;
  for (const { folder, ok, book, problem } of entries) {
    if (!ok) {
      failures.push(`${folder}: ${problem.message}`);
      continue;
    }
    await open(`/#/books/${folder}`);
    if (!(await textOf("#root")).includes(book.title)) failures.push(`${where}: không thấy tên sách`);
    await checkFiles();

    const pages = [...(book.front ?? []), ...book.chapters.flatMap((chapter) => chapter.lessons), ...(book.back ?? [])];
    for (const { id } of pages) {
      await open(`/#/books/${folder}/${id}`);
      lessons += 1;
      if ((await page.locator('[data-part="lesson-title"], main h1').count()) === 0) failures.push(`${where}: bài không hiện`);
      await checkFiles();
    }
  }

  /** Đưa từng file vào khung nhìn rồi chờ nó tải thật (ảnh và khung mô phỏng tải trễ). */
  async function checkFiles() {
    for (const image of await page.locator('img[src^="/api/asset"]').all()) {
      await image.scrollIntoViewIfNeeded();
      const ready = await image.evaluate((img) => img.decode().then(() => img.naturalWidth > 0, () => false));
      if (ready) loaded.image += 1;
      else failures.push(`${where}: ảnh không hiện`);
    }
    for (const audio of await page.locator("audio").all()) {
      const ready = await audio.evaluate(
        (node) =>
          new Promise((resolve) => {
            node.addEventListener("canplay", () => resolve(node.duration > 0), { once: true });
            node.addEventListener("error", () => resolve(false), { once: true });
            node.preload = "auto";
            node.load();
            setTimeout(() => resolve(false), 5000);
          }),
      );
      if (ready) loaded.audio += 1;
      else failures.push(`${where}: âm thanh không phát được`);
    }
    for (const frame of await page.locator('iframe[src^="/api/simulation"]').all()) {
      await frame.scrollIntoViewIfNeeded();
      const content = await (await frame.elementHandle()).contentFrame();
      await content.waitForLoadState("load");
      if ((await content.locator("body *").count()) > 0) loaded.simulation += 1;
      else failures.push(`${where}: mô phỏng trống`);
    }
  }

  console.log(`${entries.length} sách, ${lessons} bài; hiện được ${loaded.image} ảnh, ${loaded.audio} âm thanh, ${loaded.simulation} mô phỏng.`);
} finally {
  await browser.close();
  await server?.close();
}

if (failures.length > 0) {
  console.error(`✖ ${failures.length} lỗi:\n${failures.slice(0, 20).join("\n")}`);
  process.exit(1);
}
console.log("✔ Mọi trang của bản build đều có nội dung, không yêu cầu nào hỏng.");
