"use client";

import type { FC } from "react";
import {
  PhaseDiagramPTView as BasePhaseDiagramPTView,
  type PhaseDiagramPTViewProps as BasePhaseDiagramPTViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookPhaseDiagramPTProps = Omit<BasePhaseDiagramPTViewProps, "theme"> & BookDomainBaseProps;

export const BookPhaseDiagramPT: FC<BookPhaseDiagramPTProps> = ({ bookTheme, ...rest }) => {
  return <BasePhaseDiagramPTView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
