"use client";

import type { FC } from "react";
import {
  SignTableView as BaseSignTableView,
  type SignTableViewProps as BaseSignTableViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookSignTableProps = Omit<BaseSignTableViewProps, "theme"> & BookDomainBaseProps;

export const BookSignTable: FC<BookSignTableProps> = ({ bookTheme, ...rest }) => {
  return <BaseSignTableView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
