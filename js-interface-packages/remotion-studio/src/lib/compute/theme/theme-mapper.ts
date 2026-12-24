import {
  INTERFACE_TO_FAST_THEME,
  type InterfaceThemeName,
} from '@webdocs/scene-renderer';

export function resolveVideoUnifiedTheme(mode: 'light' | 'dark'): InterfaceThemeName {
  return mode === 'light' ? 'remotion-light' : 'remotion-dark';
}

export function resolveVideoFastThemeId(mode: 'light' | 'dark'): string {
  return INTERFACE_TO_FAST_THEME[resolveVideoUnifiedTheme(mode)];
}
