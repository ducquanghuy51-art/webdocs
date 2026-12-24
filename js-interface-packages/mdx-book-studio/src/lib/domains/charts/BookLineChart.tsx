"use client";

import type { FC } from "react";
import {
  LineChartView as BaseLineChartView,
  type LineChartViewProps as BaseLineChartViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookLineChartProps = Omit<BaseLineChartViewProps, "theme"> & BookDomainBaseProps;

export const BookLineChart: FC<BookLineChartProps> = ({ bookTheme, ...rest }) => {
  return <BaseLineChartView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
