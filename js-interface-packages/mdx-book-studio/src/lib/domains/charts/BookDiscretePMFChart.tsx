"use client";

import type { FC } from "react";
import {
  DiscretePMFChartView as BaseDiscretePMFChartView,
  type DiscretePMFChartViewProps as BaseDiscretePMFChartViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookDiscretePMFChartProps = Omit<BaseDiscretePMFChartViewProps, "theme"> & BookDomainBaseProps;

export const BookDiscretePMFChart: FC<BookDiscretePMFChartProps> = ({ bookTheme, ...rest }) => {
  return <BaseDiscretePMFChartView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
