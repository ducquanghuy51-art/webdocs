import { use } from 'react';
import type { SlideRegistryEntry } from '../../../lib/core/types';

const ENTRY_MODULES = import.meta.glob<Record<string, SlideRegistryEntry<any>[]>>(
  '../../../lib/slide/templates/*/*/entries.ts',
);

const entriesByPurpose = new Map<string, Promise<SlideRegistryEntry<any>[]>>();

/** Tải component và dữ liệu mẫu của một mục đích slide; mỗi mục đích là một gói tải riêng. */
function loadSlideEntries(purpose: string): Promise<SlideRegistryEntry<any>[]> {
  const cached = entriesByPurpose.get(purpose);
  if (cached) return cached;

  const loadModule = Object.entries(ENTRY_MODULES).find(([file]) =>
    file.endsWith(`/${purpose}/entries.ts`),
  )?.[1];
  const pending = loadModule
    ? loadModule().then((module) => Object.values(module)[0])
    : Promise.reject(new Error(`Không có template "${purpose}".`));

  // Giữ cả lần tải hỏng: xóa đi thì React dựng lại sẽ tải lặp vô hạn. Người dùng thử lại bằng nút tải lại trang.
  entriesByPurpose.set(purpose, pending);
  return pending;
}

/** Các mục cùng mục đích; component gọi hook này phải nằm trong `LazyScreen`. */
export function useSlideEntries(purpose: string): SlideRegistryEntry<any>[] {
  return use(loadSlideEntries(purpose));
}
