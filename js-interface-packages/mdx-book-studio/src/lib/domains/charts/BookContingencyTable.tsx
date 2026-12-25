"use client";

import type { FC } from "react";
import {
  ContingencyTableView as BaseContingencyTableView,
  type ContingencyTableViewProps as BaseContingencyTableViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookContingencyTableProps = Omit<BaseContingencyTableViewProps, "theme"> & BookDomainBaseProps;

export const BookContingencyTable: FC<BookContingencyTableProps> = ({ bookTheme, ...rest }) => {
  return <BaseContingencyTableView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
