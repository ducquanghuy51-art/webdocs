import type { ThemeSources } from '../contract.js';
import { BLUEPRINT_SOURCE } from './blueprint.js';
import { CHALKBOARD_SOURCE } from './chalkboard.js';
import { EDITORIAL_SOURCE } from './editorial.js';
import { MODERN_SOURCE } from './modern.js';

/** Nơi duy nhất giữ màu, phông, góc và nét của bốn theme. */
export const THEME_SOURCES: ThemeSources = {
  editorial: EDITORIAL_SOURCE,
  modern: MODERN_SOURCE,
  blueprint: BLUEPRINT_SOURCE,
  chalkboard: CHALKBOARD_SOURCE,
};
