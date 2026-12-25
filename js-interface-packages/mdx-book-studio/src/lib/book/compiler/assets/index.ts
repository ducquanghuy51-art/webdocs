export { readImage, type LoadedImage } from "./read-image.ts";
export { readAudio, type LoadedAudio } from "./read-audio.ts";
export { readSimulation, type LoadedSimulation } from "./read-simulation.ts";
export { bundleSimulation, SIM_TS_SUFFIX } from "./bundle-simulation.ts";
export { highlightCode } from "./highlight-code.ts";
export { renderMath } from "./render-math.ts";
export {
  VIETNAMESE_LETTERS,
  restoreAccentedI,
  letterSize,
  registerVietnameseText,
} from "./vietnamese-text.ts";
export {
  STATEMENT_LIST_ID,
  hasStatements,
  emptyStatementPage,
  fillStatementPage,
} from "./statement-list.ts";
