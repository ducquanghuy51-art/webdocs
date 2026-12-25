import type React from 'react';
import {useEffect, useState} from 'react';
import type {ShowcaseItem} from './types';

export type DemoState =
  | {status: 'loading'}
  | {status: 'ready'; Component: React.FC}
  | {status: 'error'};

const loadedDemos = new Map<string, React.FC>();

/** Tải demo của mục khi cần hiển thị. Mục đã tải được dùng lại ngay, không qua trạng thái chờ. */
export function useDemoComponent(item: ShowcaseItem, enabled = true): DemoState {
  const [failedId, setFailedId] = useState<string | null>(null);
  const [, setLoadedId] = useState<string | null>(null);
  const loaded = loadedDemos.get(item.id);

  useEffect(() => {
    if (!enabled || loadedDemos.has(item.id)) return;
    let cancelled = false;
    setFailedId(null);
    item
      .loadDemo()
      .then((Component) => {
        loadedDemos.set(item.id, Component);
        if (!cancelled) setLoadedId(item.id);
      })
      .catch((error: unknown) => {
        console.error(`Không tải được bản xem trước của "${item.id}"`, error);
        if (!cancelled) setFailedId(item.id);
      });
    return () => {
      cancelled = true;
    };
  }, [enabled, item]);

  if (enabled && loaded) return {status: 'ready', Component: loaded};
  return failedId === item.id ? {status: 'error'} : {status: 'loading'};
}
