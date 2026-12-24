"use client";

import type { FC } from "react";
import {
  HeatmapMatrixView as BaseHeatmapMatrixView,
  type HeatmapMatrixViewProps as BaseHeatmapMatrixViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookHeatmapMatrixProps = Omit<BaseHeatmapMatrixViewProps, "theme"> &
  BookDomainBaseProps;

export const BookHeatmapMatrix: FC<BookHeatmapMatrixProps> = ({ bookTheme, ...rest }) => {
  return <BaseHeatmapMatrixView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
