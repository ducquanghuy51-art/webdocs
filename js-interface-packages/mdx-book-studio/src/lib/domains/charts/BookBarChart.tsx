"use client";

import type { FC } from "react";
import {
  BarChartView as BaseBarChartView,
  type BarChartViewProps as BaseBarChartViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookBarChartProps = Omit<BaseBarChartViewProps, "theme"> & BookDomainBaseProps;

export const BookBarChart: FC<BookBarChartProps> = ({ bookTheme, ...rest }) => {
  return <BaseBarChartView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
