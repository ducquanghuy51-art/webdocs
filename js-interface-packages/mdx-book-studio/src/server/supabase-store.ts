// Nơi lưu là Storage của Supabase, gọi qua giao diện web (REST) bằng `fetch` có sẵn của Node (M3 nhóm 3).
// Quy tắc an toàn: khóa chỉ nằm trong tiêu đề yêu cầu, không bao giờ vào thông báo lỗi hay nơi khác.

import { MANIFEST_FILE } from "../schema/index.ts";
import { PublishError, type PublishStore, type StoreEntry, type VersionFile, type WriteHooks } from "./store.ts";

export interface SupabaseConfig {
  /** Địa chỉ dự án, ví dụ `https://abcd.supabase.co`. */
  url: string;
  /** Khóa quản trị: `service_role` (JWT, bắt đầu bằng `eyJ`) hoặc secret key kiểu mới (`sb_secret_...`). */
  key: string;
  bucket: string;
}

export interface SupabaseOptions {
  /** Cho test. */
  fetch?: typeof fetch;
  /** Thời hạn chờ mỗi yêu cầu, mili giây. */
  timeoutMs?: number;
}

const CONTENT_TYPES: Record<string, string> = {
  json: "application/json",
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
};

const LIST_PAGE = 1000;
const DELETE_CHUNK = 100;

const encodePath = (file: string) => file.split("/").map(encodeURIComponent).join("/");

export function supabaseStore(config: SupabaseConfig, options: SupabaseOptions = {}): PublishStore {
  const doFetch = options.fetch ?? fetch;
  const timeoutMs = options.timeoutMs ?? 30_000;
  const base = config.url.replace(/\/+$/, "");
  const bucket = encodeURIComponent(config.bucket);
  let prepared = false;

  /** Khóa kiểu mới chỉ gửi ở `apikey`; khóa JWT kiểu cũ gửi cả hai (theo tài liệu Supabase). */
  const authHeaders = (): Record<string, string> =>
    config.key.startsWith("eyJ") ? { apikey: config.key, Authorization: `Bearer ${config.key}` } : { apikey: config.key };

  async function call(method: string, endpoint: string, init: { body?: BodyInit; headers?: Record<string, string> } = {}): Promise<Response> {
    try {
      return await doFetch(`${base}${endpoint}`, {
        method,
        headers: { ...authHeaders(), ...init.headers },
        ...(init.body !== undefined ? { body: init.body } : {}),
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (error) {
      const name = (error as { name?: string }).name;
      if (name === "TimeoutError" || name === "AbortError") {
        throw new PublishError(`Supabase không trả lời trong ${Math.round(timeoutMs / 1000)} giây. Kiểm tra mạng rồi chạy lại.`);
      }
      throw new PublishError("Không kết nối được tới Supabase. Kiểm tra mạng và địa chỉ MDX_BOOKS_SUPABASE_URL, rồi chạy lại.");
    }
  }

  /** Đọc phần thân lỗi để nhận dạng; không bao giờ đưa nguyên văn vào thông báo. */
  async function bodyText(response: Response): Promise<string> {
    try {
      return (await response.text()).slice(0, 500);
    } catch {
      return "";
    }
  }

  const isMissing = (status: number, body: string) =>
    status === 404 || (status === 400 && /not.?found|"404"/i.test(body));

  async function fail(response: Response, doing: string): Promise<never> {
    const body = await bodyText(response);
    const status = response.status;
    if (status === 401 || status === 403 || /invalid.*(jwt|api ?key)|unauthorized/i.test(body)) {
      throw new PublishError("Khóa bị từ chối (MDX_BOOKS_SUPABASE_KEY sai, hết hạn, hoặc không phải khóa quản trị của dự án này).");
    }
    if (isMissing(status, body) && /bucket/i.test(body)) {
      throw new PublishError(`Bucket "${config.bucket}" không tồn tại trong dự án Supabase này.`);
    }
    if (status === 413 || /exceeded the maximum|too large/i.test(body)) {
      throw new PublishError(`${doing}: file quá lớn so với giới hạn của Supabase.`);
    }
    if (status === 507 || /quota|storage.*(full|limit)/i.test(body)) {
      throw new PublishError(`${doing}: hết dung lượng Storage của dự án Supabase.`);
    }
    throw new PublishError(`${doing}: Supabase trả lỗi ${status}.`);
  }

  async function read(file: string): Promise<Uint8Array | undefined> {
    const response = await call("GET", `/storage/v1/object/${bucket}/${encodePath(file)}`, {
      headers: { "cache-control": "no-cache" },
    });
    if (response.ok) return new Uint8Array(await response.arrayBuffer());
    const body = await bodyText(response);
    if (isMissing(response.status, body) && !/bucket/i.test(body)) return undefined;
    return fail(new Response(body, { status: response.status }), `Đọc ${file}`);
  }

  async function upload(file: string, data: Uint8Array, upsert: boolean): Promise<void> {
    const extension = file.slice(file.lastIndexOf(".") + 1);
    const response = await call("POST", `/storage/v1/object/${bucket}/${encodePath(file)}`, {
      body: data as unknown as BodyInit,
      headers: {
        "content-type": CONTENT_TYPES[extension] ?? "application/octet-stream",
        "x-upsert": upsert ? "true" : "false",
        // Con trỏ đổi liên tục: không để bộ nhớ đệm giữ bản cũ.
        ...(upsert ? { "cache-control": "no-cache" } : {}),
      },
    });
    if (response.ok) return;
    const body = await bodyText(response);
    if ((response.status === 400 || response.status === 409) && /already exists|duplicate/i.test(body)) {
      throw new DuplicateError(file);
    }
    await fail(new Response(body, { status: response.status }), `Tải ${file}`);
  }

  async function remove(files: string[]): Promise<void> {
    for (let i = 0; i < files.length; i += DELETE_CHUNK) {
      const response = await call("DELETE", `/storage/v1/object/${bucket}`, {
        body: JSON.stringify({ prefixes: files.slice(i, i + DELETE_CHUNK) }),
        headers: { "content-type": "application/json" },
      });
      if (!response.ok) await fail(response, "Xóa file dở dang");
    }
  }

  async function list(dir: string): Promise<StoreEntry[] | undefined> {
    const found: StoreEntry[] = [];
    for (let offset = 0; ; offset += LIST_PAGE) {
      const response = await call("POST", `/storage/v1/object/list/${bucket}`, {
        body: JSON.stringify({ prefix: dir, limit: LIST_PAGE, offset, sortBy: { column: "name", order: "asc" } }),
        headers: { "content-type": "application/json" },
      });
      if (!response.ok) await fail(response, `Liệt kê ${dir}`);
      const page = (await response.json()) as { name: string; id: string | null }[];
      for (const item of page) found.push({ name: item.name, isDir: item.id === null });
      if (page.length < LIST_PAGE) break;
    }
    // Thư mục trên Storage chỉ là tiền tố: không có file nào dưới nó thì coi như không có.
    return found.length ? found : undefined;
  }

  return {
    describe: () => `supabase://${config.bucket}`,

    async prepare() {
      if (prepared) return;
      const response = await call("GET", `/storage/v1/bucket/${bucket}`);
      if (!response.ok) {
        const body = await bodyText(response);
        if (isMissing(response.status, body)) throw new PublishError(`Bucket "${config.bucket}" không tồn tại trong dự án Supabase này.`);
        await fail(new Response(body, { status: response.status }), "Kiểm tra bucket");
      }
      const info = (await response.json()) as { public?: boolean };
      if (info.public !== false) {
        throw new PublishError(
          `Bucket "${config.bucket}" đang công khai (Public). Nội dung bài khóa không được để công khai: đổi bucket sang riêng tư (Private) rồi chạy lại.`,
        );
      }
      prepared = true;
    },

    read,
    list,

    async writeVersion(book: string, revision: string, files: VersionFile[], hooks: WriteHooks) {
      const step = hooks.beforeStep ?? (() => {});
      const root = `${book}/versions/${revision}`;
      const uploaded: string[] = [];
      try {
        step("files");
        for (const file of files.filter((f) => f.path !== MANIFEST_FILE)) {
          await upload(`${root}/${file.path}`, file.data, false);
          uploaded.push(`${root}/${file.path}`);
        }
        step("manifest");
        for (const file of files.filter((f) => f.path === MANIFEST_FILE)) {
          await upload(`${root}/${file.path}`, file.data, false);
          uploaded.push(`${root}/${file.path}`);
        }
      } catch (error) {
        // Chỉ xóa file của chính lần đăng này (đã tải xong); file trùng tên của người khác không bao giờ bị đụng.
        let leftover = false;
        try {
          if (uploaded.length) await remove(uploaded);
        } catch {
          leftover = true;
        }
        if (error instanceof DuplicateError) {
          throw new PublishError(`Bản ${revision} đã có trên Supabase (${error.file}): có thể vừa có người khác đăng. Chạy lại để lấy số mới.`);
        }
        if (leftover && error instanceof PublishError) {
          throw new PublishError(`${error.message} Không dọn được những file đã tải: thư mục ${root} còn dở dang; lệnh versions sẽ báo.`);
        }
        throw error;
      }
    },

    async deleteVersion(book: string, revision: string) {
      const files: string[] = [];
      const walk = async (dir: string): Promise<void> => {
        for (const entry of (await list(dir)) ?? []) {
          if (entry.isDir) await walk(`${dir}/${entry.name}`);
          else files.push(`${dir}/${entry.name}`);
        }
      };
      await walk(`${book}/versions/${revision}`);
      if (files.length) await remove(files);
    },

    async writePointer(book: string, text: string) {
      await upload(`${book}/current.json`, new TextEncoder().encode(text), true);
    },
  };
}

class DuplicateError extends Error {
  constructor(readonly file: string) {
    super("duplicate");
  }
}