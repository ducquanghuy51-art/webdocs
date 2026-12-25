import type { ReactElement } from "react";
import { CONTENT_PRIMITIVE_DEMOS } from "./content-demos";
import { STRUCTURE_PRIMITIVE_DEMOS } from "./structure-demos";

export const PRIMITIVE_DEMOS: Record<string, () => ReactElement> = {
  ...CONTENT_PRIMITIVE_DEMOS,
  ...STRUCTURE_PRIMITIVE_DEMOS,
};
