import { PRIMITIVE_CATALOG } from "../../../catalog/primitives";
import { PRIMITIVE_DEMOS } from "../primitives";
import type { SlotStageProps } from "./types";

export function PrimitiveStage({ wbItem }: SlotStageProps) {
  const prim = PRIMITIVE_CATALOG.find((p) => p.id === wbItem.id) ?? PRIMITIVE_CATALOG[0];
  return <div style={{ padding: 8 }}>{PRIMITIVE_DEMOS[prim.id]()}</div>;
}
