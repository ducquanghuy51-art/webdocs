"use client";

import type { FC } from "react";
import {
  ReactionKineticsPlotView as BaseReactionKineticsPlotView,
  type ReactionKineticsPlotViewProps as BaseReactionKineticsPlotViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookReactionKineticsPlotProps = Omit<BaseReactionKineticsPlotViewProps, "theme"> & BookDomainBaseProps;

export const BookReactionKineticsPlot: FC<BookReactionKineticsPlotProps> = ({ bookTheme, ...rest }) => {
  return <BaseReactionKineticsPlotView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
