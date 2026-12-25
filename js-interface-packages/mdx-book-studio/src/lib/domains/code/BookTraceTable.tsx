"use client";

import type { FC } from "react";
import {
  TraceTableView as BaseTraceTableView,
  type TraceTableViewProps as BaseTraceTableViewProps,
} from "@webdocs/domain-visuals/code";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookTraceTableProps = Omit<BaseTraceTableViewProps, "theme"> & BookDomainBaseProps;

export const BookTraceTable: FC<BookTraceTableProps> = ({ bookTheme, ...rest }) => {
  return <BaseTraceTableView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
