// Máy chủ Storage giả dùng chung cho các test (M3 nhóm 3 và 4): dựng theo tài liệu Supabase, chưa đối chiếu với dự án thật.
import { createServer, type IncomingMessage, type Server } from "node:http";
import type { AddressInfo } from "node:net";
export const BUCKET = "test-bucket";
export const LEGACY_KEY = "eyJ-khoa-giai-cu-0123456789";
export const NEW_KEY = "sb_secret_khoa_moi_0123456789";

interface Logged {
  method: string;
  url: string;
  upsert?: string;
  cache?: string;
  hasAuthorization: boolean;
}

export class FakeSupabase {
  objects = new Map<string, Buffer>();
  log: Logged[] = [];
  isPublic = false;
  bucketExists = true;
  key = LEGACY_KEY;
  /** Trả lỗi 500 cho lần tải file (POST object) thứ N tính từ 1. */
  failUpload: number | undefined;
  failDelete = false;
  delayMs = 0;
  /** Gọi ngay trước khi xử lý một lần tải; để giả lập người khác chen vào. */
  beforeUpload: ((file: string) => void) | undefined;
  uploads = 0;
  server: Server;
  url = "";

  constructor() {
    this.server = createServer((req, res) => void this.handle(req, res));
  }

  async start(): Promise<void> {
    await new Promise<void>((resolve) => this.server.listen(0, "127.0.0.1", resolve));
    this.url = `http://127.0.0.1:${(this.server.address() as AddressInfo).port}`;
  }
  async stop(): Promise<void> {
    this.server.closeAllConnections();
    await new Promise<void>((resolve) => this.server.close(() => resolve()));
  }

  keys(prefix = ""): string[] {
    return [...this.objects.keys()].filter((k) => k.startsWith(prefix)).sort();
  }
  uploadsLogged = () => this.log.filter((l) => l.method === "POST" && !l.url.includes("/object/list/"));
  writes = () => this.log.filter((l) => l.method === "POST" && !l.url.includes("/object/list/") || l.method === "DELETE");

  private async handle(req: IncomingMessage, res: import("node:http").ServerResponse): Promise<void> {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const body = Buffer.concat(chunks);
    const send = (status: number, data: unknown) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(typeof data === "string" ? data : JSON.stringify(data));
    };
    if (this.delayMs) await new Promise((r) => setTimeout(r, this.delayMs));
    const url = req.url ?? "";
    const method = req.method ?? "";
    this.log.push({
      method,
      url,
      ...(req.headers["x-upsert"] ? { upsert: String(req.headers["x-upsert"]) } : {}),
      ...(req.headers["cache-control"] ? { cache: String(req.headers["cache-control"]) } : {}),
      hasAuthorization: "authorization" in req.headers,
    });
    const legacy = this.key.startsWith("eyJ");
    const okAuth = req.headers["apikey"] === this.key && (!legacy || req.headers["authorization"] === `Bearer ${this.key}`);
    if (!okAuth) return send(401, { statusCode: "401", error: "Unauthorized", message: "Invalid API key" });

    const bucketMatch = /^\/storage\/v1\/bucket\/([^/]+)$/.exec(url);
    if (bucketMatch && method === "GET") {
      if (!this.bucketExists) return send(400, { statusCode: "404", error: "Bucket not found", message: "Bucket not found" });
      return send(200, { id: BUCKET, name: BUCKET, public: this.isPublic });
    }
    if (!this.bucketExists) return send(400, { statusCode: "404", error: "Bucket not found", message: "Bucket not found" });

    const listMatch = /^\/storage\/v1\/object\/list\/([^/]+)$/.exec(url);
    if (listMatch && method === "POST") {
      const { prefix, limit, offset } = JSON.parse(body.toString()) as { prefix: string; limit: number; offset: number };
      const dir = prefix ? `${prefix}/` : "";
      const names = new Map<string, boolean>();
      for (const key of this.objects.keys()) {
        if (!key.startsWith(dir)) continue;
        const rest = key.slice(dir.length);
        const slash = rest.indexOf("/");
        names.set(slash < 0 ? rest : rest.slice(0, slash), slash >= 0);
      }
      const all = [...names].sort(([a], [b]) => (a < b ? -1 : 1)).map(([name, isDir]) => ({ name, id: isDir ? null : "obj" }));
      return send(200, all.slice(offset, offset + limit));
    }
    if (method === "DELETE" && /^\/storage\/v1\/object\/[^/]+$/.test(url)) {
      if (this.failDelete) return send(500, { message: "boom" });
      for (const prefix of (JSON.parse(body.toString()) as { prefixes: string[] }).prefixes) this.objects.delete(prefix);
      return send(200, []);
    }
    const objectMatch = /^\/storage\/v1\/object\/[^/]+\/(.+)$/.exec(url);
    if (objectMatch) {
      const key = decodeURIComponent(objectMatch[1]!).split("/").join("/");
      if (method === "GET") {
        const found = this.objects.get(key);
        if (!found) return send(400, { statusCode: "404", error: "not_found", message: "Object not found" });
        res.writeHead(200);
        res.end(found);
        return;
      }
      if (method === "POST") {
        this.uploads++;
        this.beforeUpload?.(key);
        if (this.failUpload === this.uploads) return send(500, { message: "boom" });
        if (this.objects.has(key) && req.headers["x-upsert"] !== "true") {
          return send(400, { statusCode: "409", error: "Duplicate", message: "The resource already exists" });
        }
        this.objects.set(key, body);
        return send(200, { Key: `${BUCKET}/${key}` });
      }
    }
    return send(404, { message: "no route" });
  }
}

