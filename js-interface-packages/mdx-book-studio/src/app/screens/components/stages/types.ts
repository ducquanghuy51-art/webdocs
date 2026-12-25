import type { StudioWorkbenchItem } from "@webdocs/studio-shell";
import type { StudioState } from "../../../state/use-studio-state";

export interface SlotStageProps {
  readonly studio: StudioState;
  readonly wbItem: StudioWorkbenchItem;
}
