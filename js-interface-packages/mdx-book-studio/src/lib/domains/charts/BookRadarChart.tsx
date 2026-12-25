"use client";

import type { FC } from "react";
import {
  RadarChartView as BaseRadarChartView,
  type RadarChartViewProps as BaseRadarChartViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookRadarChartProps = Omit<BaseRadarChartViewProps, "theme"> &
  BookDomainBaseProps;

export const BookRadarChart: FC<BookRadarChartProps> = ({ bookTheme, ...rest }) => {
  return <BaseRadarChartView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
