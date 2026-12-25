"use client";

import type { FC } from "react";
import {
  PieDonutChartView as BasePieDonutChartView,
  type PieDonutChartViewProps as BasePieDonutChartViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookPieDonutChartProps = Omit<BasePieDonutChartViewProps, "theme"> &
  BookDomainBaseProps;

export const BookPieDonutChart: FC<BookPieDonutChartProps> = ({ bookTheme, ...rest }) => {
  return <BasePieDonutChartView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
