// API thư viện sách cho web xem trước. Bản dev và bản build (`preview:lan`) dùng chung một bộ xử lý; chỉ đọc.
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT_DIR = path.resolve(import.meta.dirname, "..");
const MODULES = {
  library: "/src/lib/book/compiler/parser/read-library.ts",
  assets: "/src/schema/assets.ts",
  preview: "/src/schema/preview.ts",
  published: "/src/schema/published.ts",
};

function booksRoot() {
  return path.resolve(process.env.MDX_BOOKS_DIR ?? "examples/books");
}

/** Số sách mẫu ghi vào trang, để số đếm đúng ngay từ lần vẽ đầu, trước khi tải xong thư viện. */
export function exampleCountTag() {
  const root = booksRoot();
  const count = existsSync(root)
    ? readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory() && !entry.name.startsWith(".")).length
    : 0;
  return { tag: "meta", attrs: { name: "mdx-example-count", content: String(count) }, injectTo: /** @type {const} */ ("head") };
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

function sendNotFound(res) {
  res.statusCode = 404;
  res.end("Not found");
}

/** Yêu cầu đến thẳng từ chính máy đang chạy lệnh. Có tiêu đề chuyển tiếp thì người đọc thật ở nơi khác. */
export function isLocalRequest(req) {
  if (req.headers["x-forwarded-for"] || req.headers.forwarded) return false;
  const address = (req.socket.remoteAddress ?? "").replace(/^::ffff:/, "");
  return address === "::1" || address.startsWith("127.");
}

/** id các trang đọc thử (`preview` trong book.yaml), cùng cách tính quyền với bản đăng. */
function freePages(buildCatalog, compiled) {
  const { front = [], chapters, back = [] } = buildCatalog(compiled.book, compiled.preview);
  const pages = [...front, ...chapters.flatMap((chapter) => chapter.lessons), ...back];
  return new Set(pages.filter((page) => page.access === "free").map((page) => page.id));
}

/** Kiểu của file và tiêu đề trả lời; `null` nếu tên không đúng dạng do build đặt cho loại đó. */
function fileHeaders(kind, file, schema) {
  if (kind === "simulation") return schema.isSimulationFile(file) ? { ...schema.SIMULATION_HEADERS, "Cache-Control": "no-store" } : null;
  if (kind === "media") {
    const type = schema.mediaContentType(file);
    return type ? schema.mediaHeaders(type, "private") : null;
  }
  const type = schema.assetContentType(file);
  return type ? { "Content-Type": type, "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" } : null;
}

/**
 * @param {object} options
 * @param {(id: string) => Promise<any>} options.loadModule Nạp một module TypeScript của dự án, đường dẫn tính từ gốc.
 * @param {(req: import("node:http").IncomingMessage) => boolean} options.canReadLocked Người gửi yêu cầu có được đọc bài
 *   khóa không. `false`: chỉ nhận tên bài và nội dung đọc thử; nội dung khóa không rời máy chủ.
 */
export function createLibraryApi({ loadModule, canReadLocked }) {
  const cache = new Map();

  return async function libraryApi(req, res, next) {
    const reqUrl = req.url ?? "";
    if (!reqUrl.startsWith("/api/")) return next();
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.setHeader("Allow", "GET, HEAD");
      return sendJson(res, 405, { error: "method_not_allowed" });
    }

    const trusted = canReadLocked(req);
    try {
      const url = new URL(reqUrl, "http://localhost");
      const param = (name) => url.searchParams.get(name) ?? "";
      const { libraryVersion, readLibrary } = await loadModule(MODULES.library);
      const { buildCatalog } = await loadModule(MODULES.published);
      const root = booksRoot();

      if (url.pathname === "/api/version") {
        return sendJson(res, 200, { version: libraryVersion(root) });
      }

      const entries = readLibrary(root, cache);
      // Cảnh báo và lỗi biên dịch có thể trích nguyên văn bài khóa: chỉ người soạn được xem chi tiết.
      const problemOf = (entry) => (trusted ? entry.problem : { file: entry.folder, message: "Sách đang có lỗi biên dịch." });

      if (url.pathname === "/api/library") {
        const list = entries.map((entry) =>
          entry.ok
            ? {
                folder: entry.folder,
                ok: true,
                book: entry.compiled.book,
                warnings: trusted ? entry.compiled.warnings : [],
              }
            : { folder: entry.folder, ok: false, problem: problemOf(entry) },
        );
        return sendJson(res, 200, { version: libraryVersion(root), entries: list });
      }

      const entry = entries.find((item) => item.folder === param("book"));
      const free = entry?.ok ? freePages(buildCatalog, entry.compiled) : new Set();
      const readable = (lessonId) => trusted || free.has(lessonId);

      if (url.pathname === "/api/lesson") {
        const lesson = entry?.ok
          ? entry.compiled.lessons.find((item) => item.id === param("lesson"))
          : undefined;
        if (lesson && !readable(lesson.id)) {
          return sendJson(res, 403, {
            status: "locked",
            book: entry.compiled.book,
            page: { id: lesson.id, title: lesson.title, chapterNumber: lesson.chapterNumber, chapterTitle: lesson.chapterTitle },
          });
        }
        return sendJson(res, lesson ? 200 : 404, {
          book: entry?.ok ? entry.compiled.book : undefined,
          lesson,
          problem: entry && !entry.ok ? problemOf(entry) : undefined,
        });
      }

      if (url.pathname === "/api/preview") {
        const { findPreview } = await loadModule(MODULES.preview);
        // Có `lesson` thì chỉ tìm trong bài đó; không có thì tìm trong cả cuốn.
        const lessons = entry?.ok
          ? entry.compiled.lessons.filter((item) => !param("lesson") || item.id === param("lesson"))
          : [];
        for (const lesson of lessons) {
          const content = findPreview(lesson, param("target"));
          if (content) return sendJson(res, 200, readable(lesson.id) ? { status: "ok", content } : { status: "locked" });
        }
        return sendJson(res, 404, { status: "error" });
      }

      const kind = /^\/api\/(asset|media|simulation)$/.exec(url.pathname)?.[1];
      if (kind) {
        const schema = await loadModule(MODULES.assets);
        // Chỉ so với danh sách file mà build đã ghi nhận, không ghép tham số vào đường dẫn trên đĩa.
        const lessonId = param("lesson") || null;
        const headers = fileHeaders(kind, param("file"), schema);
        const asset =
          headers && entry?.ok
            ? entry.compiled.assets.find((item) => item.lessonId === lessonId && item.file === param("file"))
            : undefined;
        if (!asset) return sendNotFound(res);
        // Ảnh bìa (không thuộc bài nào) luôn công khai.
        if (lessonId !== null && !readable(lessonId)) return sendJson(res, 403, { status: "locked" });

        const range = kind === "media" ? req.headers.range : undefined;
        const serving = schema.serveRange(asset.bytes.length, range, headers);
        res.writeHead(serving.status, serving.headers);
        return res.end(serving.range ? asset.bytes.subarray(serving.range.start, serving.range.end + 1) : undefined);
      }

      return next();
    } catch (err) {
      console.error("[mdx-books] Lỗi API thư viện sách:", err);
      return sendJson(res, 500, {
        error: trusted && err instanceof Error ? err.message : "Lỗi máy chủ thư viện sách.",
      });
    }
  };
}

/** Bản dev: nạp mã qua Vite để sửa compiler là thấy ngay. Dành cho người soạn nên đọc được mọi bài. */
export function attachDevApi(server) {
  server.middlewares.use(
    createLibraryApi({ loadModule: (id) => server.ssrLoadModule(id), canReadLocked: () => true }),
  );
}

/**
 * Bản build: Node chạy thẳng TypeScript của compiler, không cần máy chủ dev. Lệnh `preview:lan` mở ra mạng nội bộ,
 * nên chỉ chính máy đang chạy lệnh đọc được bài khóa; thiết bị khác chỉ nhận phần đọc thử.
 */
export function attachPreviewApi(server) {
  server.middlewares.use(
    createLibraryApi({
      loadModule: (id) => import(pathToFileURL(path.join(ROOT_DIR, id)).href),
      canReadLocked: isLocalRequest,
    }),
  );
}
