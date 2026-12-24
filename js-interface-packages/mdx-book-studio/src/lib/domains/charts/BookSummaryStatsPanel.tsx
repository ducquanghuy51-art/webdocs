"use client";

import type { FC } from "react";
import {
  SummaryStatsPanelView as BaseSummaryStatsPanelView,
  type SummaryStatsPanelViewProps as BaseSummaryStatsPanelViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookSummaryStatsPanelProps = Omit<BaseSummaryStatsPanelViewProps, "theme"> & BookDomainBaseProps;

export const BookSummaryStatsPanel: FC<BookSummaryStatsPanelProps> = ({ bookTheme, ...rest }) => {
  return <BaseSummaryStatsPanelView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
