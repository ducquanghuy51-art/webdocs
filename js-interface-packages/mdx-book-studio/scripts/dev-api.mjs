import fs from "node:fs";
import path from "node:path";

const cache = new Map();

function booksRoot() {
  return path.resolve(process.env.MDX_BOOKS_DIR ?? "examples/books");
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

export function attachDevApi(server) {
  server.middlewares.use(async (req, res, next) => {
    const reqUrl = req.url ?? "";
    if (!reqUrl.startsWith("/api/")) return next();

    try {
      const url = new URL(reqUrl, "http://localhost");
      const { libraryVersion, readLibrary } = await server.ssrLoadModule("/src/lib/book/compiler/parser/read-library.ts");
      const { assetMime } = await server.ssrLoadModule("/src/schema/assets.ts");
      const root = booksRoot();

      if (url.pathname === "/api/version") {
        return sendJson(res, 200, { version: libraryVersion(root) });
      }

      const entries = readLibrary(root, cache);

      if (url.pathname === "/api/library") {
        const list = entries.map((entry) =>
          entry.ok
            ? {
                folder: entry.folder,
                ok: true,
                book: entry.compiled.book,
                warnings: entry.compiled.warnings,
              }
            : { folder: entry.folder, ok: false, problem: entry.problem },
        );
        return sendJson(res, 200, { version: libraryVersion(root), entries: list });
      }

      const bookParam = decodeURIComponent(url.searchParams.get("book") ?? "");
      const entry = entries.find((item) => item.folder === bookParam);

      if (url.pathname === "/api/lesson") {
        const lessonId = decodeURIComponent(url.searchParams.get("lesson") ?? "");
        const lesson = entry?.ok
          ? entry.compiled.lessons.find((item) => item.id === lessonId)
          : undefined;
        return sendJson(res, entry && lesson ? 200 : 404, {
          book: entry?.ok ? entry.compiled.book : undefined,
          lesson,
          problem: entry && !entry.ok ? entry.problem : undefined,
        });
      }

      if (url.pathname === "/api/preview") {
        const target = decodeURIComponent(url.searchParams.get("target") ?? "");
        if (!entry?.ok) return sendJson(res, 404, { error: "not_found" });
        const ref = entry.compiled.previews[target];
        return sendJson(res, ref ? 200 : 404, ref ?? { error: "not_found" });
      }

      if (url.pathname === "/api/asset" || url.pathname === "/api/media" || url.pathname === "/api/simulation") {
        const fileParam = decodeURIComponent(url.searchParams.get("file") ?? "");
        if (!entry?.ok) {
          res.statusCode = 404;
          return res.end("Not found");
        }
        const asset = entry.compiled.assets.find((a) => a.path === fileParam);
        if (!asset || !fs.existsSync(asset.sourcePath)) {
          res.statusCode = 404;
          return res.end("Not found");
        }
        res.statusCode = 200;
        res.setHeader(
          "Content-Type",
          url.pathname === "/api/simulation" ? "text/html; charset=utf-8" : assetMime(asset.path),
        );
        return fs.createReadStream(asset.sourcePath).pipe(res);
      }

      return next();
    } catch (err) {
      return sendJson(res, 500, {
        error: err instanceof Error ? err.message : "Internal dev API error",
      });
    }
  });
}
