// Dọn bản cũ (M3 nhóm 5). Không bao giờ sửa `current.json` và không bao giờ xóa bản hiện hành.
// Mặc định chỉ lập kế hoạch; xóa thật khi gọi `executePrune`.

import { MANIFEST_FILE, REVISION_PATTERN, revisionNumber, VERSIONS_FOLDER } from "../schema/index.ts";
import { existingRevisions, readCurrent } from "./publish.ts";
import { asStore, PublishError, type StoreLike } from "./store.ts";

export const DEFAULT_KEEP = 10;

export interface PruneItem {
  revision: string;
  /** `old`: bản hoàn chỉnh cũ hơn số bản được giữ. `incomplete`: thư mục dở dang cũ hơn bản hoàn chỉnh mới nhất. */
  reason: "old" | "incomplete";
}

export interface PrunePlan {
  current: string;
  keep: string[];
  remove: PruneItem[];
}

const BOOK_ID = /^[a-z0-9][a-z0-9-]*$/;

/** `keep` là số bản hoàn chỉnh gần nhất được giữ (không tính bản hiện hành nếu nó nằm ngoài nhóm đó). */
export async function planPrune(place: StoreLike, bookId: string, keep: number = DEFAULT_KEEP): Promise<PrunePlan> {
  if (!Number.isInteger(keep) || keep < 1) throw new PublishError("--keep phải là số nguyên từ 1 trở lên.");
  if (!BOOK_ID.test(bookId)) throw new PublishError(`Mã sách "${bookId}" không dùng được làm tên thư mục.`);
  const store = asStore(place);
  await store.prepare();
  let current: string;
  try {
    current = (await readCurrent(store, bookId)).revision;
  } catch {
    throw new PublishError("Chưa có bản hiện hành hợp lệ (current.json), nên không dọn gì.");
  }
  const all = await existingRevisions(store, bookId);
  if (!all.includes(current)) throw new PublishError(`Bản hiện hành ${current} không có thư mục; không dọn gì.`);

  const complete: string[] = [];
  const incomplete: string[] = [];
  for (const revision of all) {
    const has = (await store.read(`${bookId}/${VERSIONS_FOLDER}/${revision}/${MANIFEST_FILE}`)) !== undefined;
    (has ? complete : incomplete).push(revision);
  }
  if (!complete.includes(current)) {
    throw new PublishError(`Bản hiện hành ${current} chưa hoàn chỉnh (thiếu ${MANIFEST_FILE}); không dọn gì.`);
  }
  const number = (revision: string) => revisionNumber(revision)!;
  const newest = Math.max(...complete.map(number));
  const kept = new Set([...complete].sort((a, b) => number(b) - number(a)).slice(0, keep));
  kept.add(current);

  const remove: PruneItem[] = [
    ...complete.filter((revision) => !kept.has(revision)).map((revision): PruneItem => ({ revision, reason: "old" })),
    // Thư mục dở dang có số lớn hơn mọi bản hoàn chỉnh có thể là một lần đăng đang chạy: không đụng.
    ...incomplete.filter((revision) => number(revision) < newest).map((revision): PruneItem => ({ revision, reason: "incomplete" })),
  ].sort((a, b) => number(a.revision) - number(b.revision));
  return { current, keep: [...kept].sort((a, b) => number(a) - number(b)), remove };
}

/** Xóa đúng các bản trong kế hoạch. Mỗi bản được kiểm lại dạng tên trước khi xóa. */
export async function executePrune(place: StoreLike, bookId: string, plan: PrunePlan): Promise<string[]> {
  const store = asStore(place);
  const removed: string[] = [];
  for (const item of plan.remove) {
    if (!REVISION_PATTERN.test(item.revision) || item.revision === plan.current) {
      throw new PublishError(`Không xóa ${item.revision}.`);
    }
    await store.deleteVersion(bookId, item.revision);
    removed.push(item.revision);
  }
  return removed;
}