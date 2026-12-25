import type { ReactElement } from "react";
import { ANALYSIS_TEMPLATE_DEMOS } from "./analysis";
import { OPENING_TEMPLATE_DEMOS } from "./opening";
import { PRACTICE_TEMPLATE_DEMOS } from "./practice";
import { STEM_TEMPLATE_DEMOS } from "./stem";
import { THEORY_TEMPLATE_DEMOS } from "./theory";

/** Mẫu dựng của từng template theo mục đích, mỗi nhóm một tệp. */
export const TEMPLATE_DEMOS: Record<string, () => ReactElement> = {
  ...OPENING_TEMPLATE_DEMOS,
  ...THEORY_TEMPLATE_DEMOS,
  ...ANALYSIS_TEMPLATE_DEMOS,
  ...PRACTICE_TEMPLATE_DEMOS,
  ...STEM_TEMPLATE_DEMOS,
};
