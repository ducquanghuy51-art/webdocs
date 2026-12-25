"use client";

import type { FC } from "react";
import {
  HistogramView as BaseHistogramView,
  type HistogramViewProps as BaseHistogramViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookHistogramProps = Omit<BaseHistogramViewProps, "theme"> & BookDomainBaseProps;

export const BookHistogram: FC<BookHistogramProps> = ({ bookTheme, ...rest }) => {
  return <BaseHistogramView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
