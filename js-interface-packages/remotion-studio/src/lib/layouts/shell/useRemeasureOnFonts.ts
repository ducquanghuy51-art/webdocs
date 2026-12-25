import {useEffect, useReducer} from 'react';

/** Vẽ lại sau khi phông tải xong, vì kích thước đo bằng phông thay thế không còn đúng. */
export function useRemeasureOnFonts(): void {
  const [, remeasure] = useReducer((count: number) => count + 1, 0);
  useEffect(() => {
    const {fonts} = document;
    if (!fonts?.addEventListener) return;
    fonts.addEventListener('loadingdone', remeasure);
    return () => fonts.removeEventListener('loadingdone', remeasure);
  }, []);
}
