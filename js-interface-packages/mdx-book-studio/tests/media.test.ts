// M5 nhóm 2: âm thanh và video. Tệp âm thanh thử được dựng đúng theo đặc tả từng định dạng; Range kiểm theo RFC 9110.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { matchesAudio } from "../src/lib/book/compiler/assets/read-audio";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { createBook } from "../src/lib/book/compiler/cli/scaffold";
import {
  isMediaFile,
  isVideoId,
  mediaContentType,
  mediaHeaders,
  mediaPath,
  parseByteRange,
  serveRange,
  videoEmbedUrl,
  videoWatchUrl,
} from "../src/schema/assets";
import { FORMAT_VERSION, type ContentBlock } from "../src/schema/document";
import { collectIds } from "../src/schema/published";
import { buildSearchIndex } from "../src/schema/search";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";
import { VIDEO_SANDBOX, BookVideoPlayer } from "../src/lib/primitives/media/video-player";
import { createReaderGate, publishBook, PublishError } from "../src/server/index";

let work = "";
beforeEach(() => {
  work = mkdtempSync(path.join(tmpdir(), "mdx-books-media-"));
});
afterEach(() => rmSync(work, { recursive: true, force: true }));

// ---------- File âm thanh dựng theo đặc tả ----------

const wav = (extra = 0) => {
  const data = Buffer.alloc(200 + extra, 1);
  const header = Buffer.alloc(44);
  header.write("RIFF", 0); header.writeUInt32LE(36 + data.length, 4); header.write("WAVE", 8); header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22); header.writeUInt32LE(8000, 24);
  header.writeUInt32LE(16000, 28); header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34); header.write("data", 36); header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
};
const ogg = () => Buffer.concat([Buffer.from("OggS", "latin1"), Buffer.alloc(60, 2)]);
const m4a = () => Buffer.concat([Buffer.from([0, 0, 0, 0x18]), Buffer.from("ftypM4A ", "latin1"), Buffer.alloc(40, 3)]);
const mp3Id3 = () => Buffer.concat([Buffer.from("ID3", "latin1"), Buffer.from([3, 0, 0, 0, 0, 0, 0]), Buffer.alloc(60, 4)]);
const mp3Frame = () => Buffer.concat([Buffer.from([0xff, 0xfb, 0x90, 0x00]), Buffer.alloc(60, 5)]);

describe("kiểm nội dung âm thanh", () => {
  it("nhận đúng định dạng theo nội dung", () => {
    expect(matchesAudio("wav", wav())).toBe(true);
    expect(matchesAudio("ogg", ogg())).toBe(true);
    expect(matchesAudio("m4a", m4a())).toBe(true);
    expect(matchesAudio("mp3", mp3Id3())).toBe(true);
    expect(matchesAudio("mp3", mp3Frame())).toBe(true);
  });
  it("từ chối khi đuôi không khớp nội dung hoặc file ngắn quá", () => {
    expect(matchesAudio("wav", ogg())).toBe(false);
    expect(matchesAudio("mp3", wav())).toBe(false);
    expect(matchesAudio("m4a", mp3Id3())).toBe(false);
    expect(matchesAudio("ogg", m4a())).toBe(false);
    expect(matchesAudio("wav", Buffer.from("RIFF", "latin1"))).toBe(false);
    expect(matchesAudio("mp3", Buffer.from([0xff, 0x1f, 0, 0]))).toBe(false);
    expect(matchesAudio("mp3", Buffer.alloc(0))).toBe(false);
  });
  it("tên file và kiểu nội dung", () => {
    const hash = "a".repeat(32);
    expect(isMediaFile(`${hash}.wav`)).toBe(true);
    expect(isMediaFile(`${hash}.mp4`)).toBe(false);
    expect(isMediaFile("tone.wav")).toBe(false);
    expect([mediaContentType(`${hash}.mp3`), mediaContentType(`${hash}.m4a`), mediaContentType(`${hash}.ogg`), mediaContentType(`${hash}.wav`)]).toEqual([
      "audio/mpeg", "audio/mp4", "audio/ogg", "audio/wav",
    ]);
    expect(mediaContentType("x.wav")).toBeNull();
  });
});

// ---------- Video: địa chỉ dựng từ mã ----------

describe("địa chỉ video", () => {
  it("YouTube và Vimeo dựng đúng từng ký tự", () => {
    expect(videoEmbedUrl({ provider: "youtube", video: "WUvTyaaNkzM" })).toBe("https://www.youtube-nocookie.com/embed/WUvTyaaNkzM?rel=0");
    expect(videoEmbedUrl({ provider: "youtube", video: "WUvTyaaNkzM", start: 75 })).toBe("https://www.youtube-nocookie.com/embed/WUvTyaaNkzM?rel=0&start=75");
    expect(videoEmbedUrl({ provider: "vimeo", video: "123456789" })).toBe("https://player.vimeo.com/video/123456789");
    expect(videoEmbedUrl({ provider: "vimeo", video: "123456789", start: 30 })).toBe("https://player.vimeo.com/video/123456789#t=30s");
    expect(videoWatchUrl({ provider: "youtube", video: "WUvTyaaNkzM", start: 75 })).toBe("https://www.youtube.com/watch?v=WUvTyaaNkzM&t=75s");
    expect(videoWatchUrl({ provider: "vimeo", video: "123456789" })).toBe("https://vimeo.com/123456789");
  });
  it("mã sai dạng bị từ chối", () => {
    expect(isVideoId("youtube", "WUvTyaaNkzM")).toBe(true);
    for (const bad of ["", "short", "WUvTyaaNkzM1", "WUvTyaaNk/M", "WUvTyaaNk M", "../../evil", "<script>aa"]) expect(isVideoId("youtube", bad), bad).toBe(false);
    expect(isVideoId("vimeo", "123456")).toBe(true);
    for (const bad of ["12345", "1234567890123", "12a456", "", "https://x"]) expect(isVideoId("vimeo", bad), bad).toBe(false);
  });
});

// ---------- Range ----------

describe("parseByteRange và serveRange", () => {
  it("các dạng hợp lệ (cỡ file 1000)", () => {
    expect(parseByteRange("bytes=0-99", 1000)).toEqual({ start: 0, end: 99 });
    expect(parseByteRange("bytes=100-", 1000)).toEqual({ start: 100, end: 999 });
    expect(parseByteRange("bytes=-50", 1000)).toEqual({ start: 950, end: 999 });
    expect(parseByteRange("bytes=900-5000", 1000)).toEqual({ start: 900, end: 999 });
    expect(parseByteRange("bytes=-5000", 1000)).toEqual({ start: 0, end: 999 });
    expect(parseByteRange("bytes=999-999", 1000)).toEqual({ start: 999, end: 999 });
  });
  it("không có hoặc sai dạng thì bỏ qua (trả cả file)", () => {
    for (const header of [undefined, null, "", "bytes=", "bytes=-", "items=0-5", "bytes=5-2", "bytes=0-1,5-9", "bytes=a-b", "0-5"]) {
      expect(parseByteRange(header, 1000), String(header)).toBeNull();
    }
  });
  it("vượt cỡ file thì không thỏa (416)", () => {
    expect(parseByteRange("bytes=1000-", 1000)).toBe("unsatisfiable");
    expect(parseByteRange("bytes=5000-6000", 1000)).toBe("unsatisfiable");
    expect(parseByteRange("bytes=-0", 1000)).toBe("unsatisfiable");
    expect(parseByteRange("bytes=0-5", 0)).toBe("unsatisfiable");
    expect(parseByteRange("bytes=-5", 0)).toBe("unsatisfiable");
  });
  it("serveRange: 200, 206, 416 kèm tiêu đề đúng", () => {
    const base = mediaHeaders("audio/wav", "private");
    expect(base).toEqual({ "Content-Type": "audio/wav", "Accept-Ranges": "bytes", "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store, no-transform" });
    expect(mediaHeaders("audio/wav", "public")["Cache-Control"]).toBe("public, max-age=60, no-transform");
    const full = serveRange(1000, undefined, base);
    expect(full).toMatchObject({ status: 200, range: { start: 0, end: 999 } });
    expect(full.headers["Content-Length"]).toBe("1000");
    const part = serveRange(1000, "bytes=0-99", base);
    expect(part).toMatchObject({ status: 206, range: { start: 0, end: 99 } });
    expect(part.headers["Content-Range"]).toBe("bytes 0-99/1000");
    expect(part.headers["Content-Length"]).toBe("100");
    const bad = serveRange(1000, "bytes=2000-", base);
    expect(bad.status).toBe(416);
    expect(bad.headers["Content-Range"]).toBe("bytes */1000");
    expect(bad.range).toBeUndefined();
  });
});

// ---------- Biên dịch ----------

const lessonDir = () => path.join(work, "media-book", "chapter-01", "01-introduction");
function book(body: string, files: Record<string, Buffer | string> = { "tone.wav": wav() }) {
  createBook(path.join(work, "media-book"), "Sách thử âm thanh");
  writeFileSync(path.join(lessonDir(), "lesson.mdx"), `---\nid: introduction\ntitle: Mở đầu\n---\n\n${body}\n`);
  for (const [name, data] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(lessonDir(), name)), { recursive: true });
    writeFileSync(path.join(lessonDir(), name), data);
  }
  return path.join(work, "media-book");
}
const AUDIO = '<Audio id="audio-1" src="./tone.wav" title="Âm chuẩn" description="Một âm thuần." />';
const VIDEO = '<Video id="video-1" provider="youtube" video="WUvTyaaNkzM" title="Giải tích" description="Video giới thiệu." start="75" />';
const failure = (dir: string) => {
  try {
    compileBook(dir);
  } catch (error) {
    if (error instanceof CompileError) return error.format();
    throw error;
  }
  throw new Error("đáng lẽ phải báo lỗi");
};
const blockOf = (lesson: ReturnType<typeof compileBook>["lessons"][number], tag: string) =>
  lesson.blocks.find((n): n is ContentBlock => n.type === "block" && n.tag === tag)!;

describe("biên dịch Audio và Video", () => {
  it("Audio: đọc file, đặt tên theo mã băm kèm đuôi, ghi vào media/<id bài>/", () => {
    const data = wav();
    const compiled = compileBook(book(`${AUDIO}\n`, { "tone.wav": data }));
    const audio = blockOf(compiled.lessons[0]!, "Audio");
    const expected = `${createHash("sha256").update(data).digest("hex").slice(0, 32)}.wav`;
    expect(audio.audio).toEqual({ file: expected, lessonId: "introduction", description: "Một âm thanh." .replace("Một âm thanh.", "Một âm thuần.") });
    expect(audio.label).toBe("Âm thanh");
    expect(audio.number).toBeUndefined();
    expect(compiled.assets.find((a) => a.path === mediaPath("introduction", expected))!.bytes.equals(data)).toBe(true);
    expect(compiled.book.formatVersion).toBe(FORMAT_VERSION);
  });

  it("Audio: bản ghi lời (phần bên trong thẻ) được giữ", () => {
    const dir = book('<Audio src="./tone.wav" title="A" description="B">\n\nBản ghi lời của đoạn.\n\n</Audio>');
    expect(JSON.stringify(blockOf(compileBook(dir).lessons[0]!, "Audio").children)).toContain("Bản ghi lời của đoạn.");
  });

  it("Video: lưu provider, mã, mô tả, start; không có tài sản", () => {
    const compiled = compileBook(book(`${VIDEO}\n`, {}));
    expect(blockOf(compiled.lessons[0]!, "Video").video).toEqual({ provider: "youtube", video: "WUvTyaaNkzM", description: "Video giới thiệu.", start: 75 });
    expect(compiled.assets.filter((a) => a.path.startsWith("media/"))).toEqual([]);
  });

  it("start bằng 0 hoặc không có thì không ghi start", () => {
    const compiled = compileBook(book('<Video provider="vimeo" video="123456789" title="A" description="B" start="0" />', {}));
    expect(blockOf(compiled.lessons[0]!, "Video").video).toEqual({ provider: "vimeo", video: "123456789", description: "B" });
  });

  it("lỗi báo tệp:dòng:cột bằng tiếng Việt", () => {
    const cases: [string, Record<string, Buffer | string>, RegExp][] = [
      ['<Audio src="./khong-co.wav" title="A" description="B" />', {}, /Âm thanh \.\/khong-co\.wav: không có file này/],
      ['<Audio src="./a.mp4" title="A" description="B" />', { "a.mp4": wav() }, /phải bắt đầu bằng \.\/ và trỏ tới file \.mp3, \.m4a, \.ogg, \.wav/],
      ['<Audio src="tone.wav" title="A" description="B" />', { "tone.wav": wav() }, /phải bắt đầu bằng \.\//],
      ['<Audio src="./../x.wav" title="A" description="B" />', {}, /ngoài thư mục bài/],
      ['<Audio src="./gia.wav" title="A" description="B" />', { "gia.wav": "đây không phải âm thanh" }, /nội dung không phải file WAV/],
      ['<Audio src="./gia.mp3" title="A" description="B" />', { "gia.mp3": wav() }, /nội dung không phải file MP3/],
      ['<Audio src="./big.wav" title="A" description="B" />', { "big.wav": wav(10 * 1024 * 1024) }, /lớn hơn giới hạn 10 MB/],
      ['<Audio src="./tone.wav" title="A" description="  " />', { "tone.wav": wav() }, /description không được để trống/],
      ['<Audio src="./tone.wav" title="A" />', { "tone.wav": wav() }, /description/],
      ['<Video provider="dailymotion" video="WUvTyaaNkzM" title="A" description="B" />', {}, /provider "dailymotion" chưa được hỗ trợ\. Chỉ nhận: youtube, vimeo/],
      ['<Video provider="youtube" video="ngan" title="A" description="B" />', {}, /mã YouTube gồm đúng 11 ký tự/],
      ['<Video provider="vimeo" video="abc" title="A" description="B" />', {}, /mã Vimeo gồm 6 đến 12 chữ số/],
      ['<Video provider="youtube" video="WUvTyaaNkzM" title="A" description="B" start="abc" />', {}, /start phải là số nguyên giây/],
      ['<Video provider="youtube" video="WUvTyaaNkzM" title="A" description="B" start="86400" />', {}, /start phải là số nguyên giây từ 0 đến 86399/],
      ['<Video provider="youtube" video="WUvTyaaNkzM" title="A" description=" " />', {}, /description không được để trống/],
      ['<Video provider="youtube" video="https://evil.example/x" title="A" description="B" />', {}, /mã YouTube/],
    ];
    for (const [body, files, expected] of cases) {
      rmSync(path.join(work, "media-book"), { recursive: true, force: true });
      const message = failure(book(`Dòng đầu.\n\n${body}`, files));
      expect(message, body).toMatch(expected);
      expect(message, body).toMatch(/lesson\.mdx:\d+:\d+/);
    }
  });

  it("âm thanh nặng (trên 3 MB) chỉ cảnh báo", () => {
    const compiled = compileBook(book(`${AUDIO}\n`, { "tone.wav": wav(4 * 1024 * 1024) }));
    expect(compiled.warnings.join("\n")).toMatch(/âm thanh nặng \(4\.0 MB\)/);
  });

  it("sách 'Sách thử khối' có bài âm thanh và video hợp lệ", () => {
    const lesson = compileBook("examples/books/block-samples").lessons.find((l) => l.id === "sample-media")!;
    expect(blockOf(lesson, "Audio").audio!.file).toMatch(/^[0-9a-f]{32}\.wav$/);
    expect(blockOf(lesson, "Video").video).toMatchObject({ provider: "youtube", video: "WUvTyaaNkzM", start: 75 });
  });
});

// ---------- Hiển thị ----------

describe("hiển thị", () => {
  // Sách thử chỉ dựng một lần cho mỗi bài kiểm (dựng lại sẽ bị scaffold từ chối ghi đè).
  let cache: { work: string; value: ReturnType<typeof compileBook>["lessons"][number] } | undefined;
  const lesson = () => {
    if (cache?.work !== work) cache = { work, value: compileBook(book(`${AUDIO}\n\n${VIDEO}\n`)).lessons[0]! };
    return cache.value;
  };
  const url = ({ lessonId, file }: { lessonId: string; file: string }) => `/media/${lessonId}/${file}`;

  it("Audio: controls và preload=none, mô tả luôn hiện, chưa có địa chỉ thì có câu báo", () => {
    const html = renderToStaticMarkup(createElement(BookLessonView, { lesson: lesson(), mediaUrl: url }));
    const tag = /<audio [^>]*>/.exec(html)![0];
    expect(tag).toContain("controls");
    expect(tag).toContain('preload="none"');
    expect(tag).toMatch(/src="\/media\/introduction\/[0-9a-f]{32}\.wav"/);
    expect(html).toContain('<p data-part="description">Một âm thuần.</p>');
    const without = renderToStaticMarkup(createElement(BookLessonView, { lesson: lesson() }));
    expect(without).not.toContain("<audio");
    expect(without).toContain("Âm thanh chưa khả dụng");
    expect(without).toContain("Một âm thuần.");
  });

  it("Audio: bản ghi lời nằm trong mục gập", () => {
    expect(renderToStaticMarkup(createElement(BookLessonView, { lesson: lesson(), mediaUrl: url }))).not.toContain("Bản ghi lời");
    rmSync(path.join(work, "media-book"), { recursive: true, force: true });
    const withText = compileBook(book('<Audio src="./tone.wav" title="A" description="B">\n\nLời ghi X.\n\n</Audio>')).lessons[0]!;
    const html = renderToStaticMarkup(createElement(BookLessonView, { lesson: withText, mediaUrl: url }));
    expect(html).toContain("<summary>Bản ghi lời</summary>");
    expect(html).toContain("Lời ghi X.");
  });

  it("Video: mặc định KHÔNG có khung (chưa gửi gì cho nhà cung cấp); có liên kết dự phòng", () => {
    const html = renderToStaticMarkup(createElement(BookLessonView, { lesson: lesson(), mediaUrl: url }));
    expect(html).toContain('<details data-part="player">');
    expect(html).not.toMatch(/<details data-part="player" open/);
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("youtube-nocookie.com");
    expect(html).toContain("Cần bật JavaScript để xem video tại đây");
    expect(html).toContain('<a href="https://www.youtube.com/watch?v=WUvTyaaNkzM&amp;t=75s" rel="noopener noreferrer">Xem trên YouTube</a>');
    expect(html).toContain('<p data-part="description">Video giới thiệu.</p>');
    expect(html).toContain("Xem video");
  });

  it("Video: khi mở thì khung có đúng sandbox, địa chỉ và các thuộc tính hạn chế", () => {
    expect(VIDEO_SANDBOX).toBe("allow-scripts allow-same-origin allow-presentation");
    const html = renderToStaticMarkup(
      createElement(BookVideoPlayer, { embedUrl: videoEmbedUrl({ provider: "youtube", video: "WUvTyaaNkzM", start: 75 }), name: "Giải tích", summary: "Xem", defaultOpen: true }),
    );
    const iframe = /<iframe [^>]*>/.exec(html)![0];
    expect(iframe).toContain('src="https://www.youtube-nocookie.com/embed/WUvTyaaNkzM?rel=0&amp;start=75"');
    expect(iframe).toContain('sandbox="allow-scripts allow-same-origin allow-presentation"');
    expect(iframe).toContain("allowFullScreen");
    expect(iframe).toContain('referrerPolicy="strict-origin-when-cross-origin"');
    expect(iframe).toContain('title="Video: Giải tích"');
    for (const forbidden of ["allow-top-navigation", "allow-popups", "allow-forms", "allow-modals", "allow-downloads"]) expect(html).not.toContain(forbidden);
    expect(html).toMatch(/<details data-part="player" open/);
  });
  it("mô tả có ký tự đặc biệt được thoát", () => {
    const evil = compileBook(book('<Video provider="youtube" video="WUvTyaaNkzM" title="A" description="<script>x()</script>" />', {})).lessons[0]!;
    const html = renderToStaticMarkup(createElement(BookLessonView, { lesson: evil }));
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });
});

// ---------- Đăng và cổng đọc ----------

describe("đăng và cổng đọc", () => {
  type User = "guest" | "buyer";
  const canRead = ({ user }: { user: User }) => user === "buyer";
  const publish = async (preview: string[], data = wav()) => {
    const compiled = compileBook(book(`${AUDIO}\n\n${VIDEO}\n`, { "tone.wav": data }));
    const store = path.join(work, "store");
    await publishBook(store, { book: compiled.book, lessons: compiled.lessons, assets: compiled.assets, preview });
    return { compiled, store, file: blockOf(compiled.lessons[0]!, "Audio").audio!.file };
  };

  it("âm thanh nằm trong manifest.files, đúng mã băm", async () => {
    const data = wav();
    const { store, file } = await publish([], data);
    const manifest = JSON.parse(readFileSync(path.join(store, "media-book", "versions", "r1", "manifest.json"), "utf8")) as { files: { path: string; sha256: string }[] };
    expect(manifest.files.find((f) => f.path === mediaPath("introduction", file))!.sha256).toBe(createHash("sha256").update(data).digest("hex"));
  });

  it("bài đọc thử: ai cũng nghe được; bài khóa: khách bị từ chối, người mua nghe được", async () => {
    const data = wav();
    const free = await publish(["introduction"], data);
    const gate = createReaderGate<User>({ store: free.store, canRead });
    const ok = await gate.media("media-book", "introduction", free.file, "guest");
    expect(ok.status).toBe("ok");
    if (ok.status === "ok") {
      expect(Buffer.from(ok.bytes).equals(data)).toBe(true);
      expect(ok.contentType).toBe("audio/wav");
      expect(ok.headers).toEqual(mediaHeaders("audio/wav", "public"));
    }
    rmSync(path.join(work, "store"), { recursive: true, force: true });
    rmSync(path.join(work, "media-book"), { recursive: true, force: true });
    const paid = await publish([], data);
    const paidGate = createReaderGate<User>({ store: paid.store, canRead });
    expect(await paidGate.media("media-book", "introduction", paid.file, "guest")).toEqual({ status: "locked" });
    expect(await paidGate.media("media-book", "introduction", paid.file, "buyer")).toMatchObject({ status: "ok", cache: "private", headers: mediaHeaders("audio/wav", "private") });
  });

  it("khách không thấy mã video: bài khóa chỉ trả màn hình khóa", async () => {
    const { store } = await publish([]);
    const gate = createReaderGate<User>({ store, canRead });
    const guest = await gate.lesson("media-book", "introduction", "guest");
    expect(guest.status).toBe("locked");
    expect(JSON.stringify(guest)).not.toContain("WUvTyaaNkzM");
    expect(JSON.stringify(await gate.lesson("media-book", "introduction", "buyer"))).toContain("WUvTyaaNkzM");
  });

  it("tên lạ đều 'không có'; canRead lỗi thì từ chối", async () => {
    const { store, file } = await publish([]);
    const gate = createReaderGate<User>({ store, canRead });
    for (const [lesson, name] of [
      ["introduction", "../manifest.json"], ["introduction", "tone.wav"], ["introduction", `${"b".repeat(32)}.wav`],
      ["introduction", file.replace(".wav", ".mp3")], ["../x", file], ["khong-co", file], ["", file],
    ] as const) {
      expect(await gate.media("media-book", lesson, name, "buyer"), `${lesson}/${name}`).toEqual({ status: "notfound" });
    }
    const broken = createReaderGate<User>({ store, canRead: () => { throw new Error("hỏng"); } });
    expect(await broken.media("media-book", "introduction", file, "buyer")).toEqual({ status: "error" });
  });

  it("đường dẫn tài sản media sai dạng bị từ chối khi đăng", async () => {
    const compiled = compileBook(book(`${AUDIO}\n`));
    const base = { book: compiled.book, lessons: compiled.lessons, preview: [] as string[] };
    for (const bad of ["media/introduction/ngan.wav", "media/../x.wav", `media/introduction/${"a".repeat(32)}.mp4`, `media/Introduction/${"a".repeat(32)}.wav`]) {
      await expect(publishBook(path.join(work, "bad"), { ...base, assets: [{ path: bad, bytes: new Uint8Array(1) }] })).rejects.toThrow(PublishError);
    }
    expect(existsSync(path.join(work, "bad"))).toBe(false);
  });

  it("mã khối giữ ổn định; tên, mô tả, bản ghi lời được lập chỉ mục", () => {
    const compiled = compileBook(book(`<Audio id="audio-1" src="./tone.wav" title="Âm chuẩn" description="Một âm thuần.">\n\nLời ghi rất riêng.\n\n</Audio>\n\n${VIDEO}\n`));
    const ids = collectIds(compiled.book, compiled.lessons);
    expect(ids).toEqual(expect.arrayContaining(["block:introduction#audio-1", "block:introduction#video-1"]));
    const texts = buildSearchIndex(compiled.book, compiled.lessons).lessons[0]!.passages.map((p) => `${p.kind}:${p.text}`);
    expect(texts).toEqual(expect.arrayContaining(["alt:Một âm thuần.", "alt:Video giới thiệu.", "block-title:Âm thanh: Âm chuẩn", "block-title:Video: Giải tích", "text:Lời ghi rất riêng."]));
  });
});