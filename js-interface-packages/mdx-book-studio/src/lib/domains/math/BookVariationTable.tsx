"use client";

import type { FC } from "react";
import {
  VariationTableView as BaseVariationTableView,
  type VariationTableViewProps as BaseVariationTableViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookVariationTableProps = Omit<BaseVariationTableViewProps, "theme"> & BookDomainBaseProps;

export const BookVariationTable: FC<BookVariationTableProps> = ({ bookTheme, ...rest }) => {
  return <BaseVariationTableView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
