"use client";

import type { FC } from "react";
import {
  ScatterRegressionView as BaseScatterRegressionView,
  type ScatterRegressionViewProps as BaseScatterRegressionViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookScatterRegressionProps = Omit<BaseScatterRegressionViewProps, "theme"> & BookDomainBaseProps;

export const BookScatterRegression: FC<BookScatterRegressionProps> = ({ bookTheme, ...rest }) => {
  return <BaseScatterRegressionView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
