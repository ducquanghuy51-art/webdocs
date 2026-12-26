import { useState } from 'react';
import { CANONICAL_THEME_SWATCHES, type CanonicalShellThemeId } from '../types.js';

const THEME_KEY = 'webdocs.studio-theme';

function storedTheme(): CanonicalShellThemeId | undefined {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    return CANONICAL_THEME_SWATCHES.find(({ id }) => id === stored)?.id;
  } catch {
    // Không có trình duyệt hoặc trình duyệt chặn lưu trữ: dùng theme mặc định.
    return undefined;
  }
}

/** Theme đang chọn của studio, được nhớ qua lần tải lại trang. */
export function useStudioTheme(): [CanonicalShellThemeId, (theme: CanonicalShellThemeId) => void] {
  const [theme, setTheme] = useState<CanonicalShellThemeId>(() => storedTheme() ?? 'editorial');
  const choose = (next: CanonicalShellThemeId) => {
    setTheme(next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Không lưu được thì chỉ lần mở này đổi.
    }
  };
  return [theme, choose];
}

const SHELL_DARK_KEY = 'webdocs.studio-shell-dark';

/** Khung sáng hay tối, được nhớ qua lần tải lại trang. Trả về trạng thái và hàm đổi qua lại. */
export function useStudioShellDark(): [boolean, () => void] {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(SHELL_DARK_KEY) === '1';
    } catch {
      return false;
    }
  });
  const toggle = () => {
    const next = !dark;
    setDark(next);
    try {
      window.localStorage.setItem(SHELL_DARK_KEY, next ? '1' : '0');
    } catch {
      // Không lưu được thì chỉ lần mở này đổi.
    }
  };
  return [dark, toggle];
}
