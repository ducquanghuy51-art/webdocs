// Nút đọc ở trang sách nên là "Bắt đầu đọc" hay "Đọc tiếp".

/**
 * Vị trí bài mà "Đọc tiếp" dẫn tới: bài chưa học đầu tiên theo thứ tự đọc. `null` thì hiện
 * "Bắt đầu đọc": chưa đánh dấu bài nào, hoặc đã học hết.
 */
export function resumeIndex(lessonIds: readonly string[], done: ReadonlySet<string>): number | null {
  if (!lessonIds.some((id) => done.has(id))) return null;
  const next = lessonIds.findIndex((id) => !done.has(id));
  return next < 0 ? null : next;
}

export { resumeIndex as bookResumeIndex };
