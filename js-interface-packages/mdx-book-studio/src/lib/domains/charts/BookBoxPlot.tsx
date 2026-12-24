"use client";

import type { FC } from "react";
import {
  BoxPlotView as BaseBoxPlotView,
  type BoxPlotViewProps as BaseBoxPlotViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookBoxPlotProps = Omit<BaseBoxPlotViewProps, "theme"> & BookDomainBaseProps;

export const BookBoxPlot: FC<BookBoxPlotProps> = ({ bookTheme, ...rest }) => {
  return <BaseBoxPlotView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
