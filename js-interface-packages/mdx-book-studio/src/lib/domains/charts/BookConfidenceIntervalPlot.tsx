"use client";

import type { FC } from "react";
import {
  ConfidenceIntervalPlotView as BaseConfidenceIntervalPlotView,
  type ConfidenceIntervalPlotViewProps as BaseConfidenceIntervalPlotViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookConfidenceIntervalPlotProps = Omit<BaseConfidenceIntervalPlotViewProps, "theme"> & BookDomainBaseProps;

export const BookConfidenceIntervalPlot: FC<BookConfidenceIntervalPlotProps> = ({ bookTheme, ...rest }) => {
  return <BaseConfidenceIntervalPlotView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
