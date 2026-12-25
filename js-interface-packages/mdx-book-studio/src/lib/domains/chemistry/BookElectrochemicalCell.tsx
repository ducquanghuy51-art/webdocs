"use client";

import type { FC } from "react";
import {
  ElectrochemicalCellView as BaseElectrochemicalCellView,
  type ElectrochemicalCellViewProps as BaseElectrochemicalCellViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookElectrochemicalCellProps = Omit<BaseElectrochemicalCellViewProps, "theme"> & BookDomainBaseProps;

export const BookElectrochemicalCell: FC<BookElectrochemicalCellProps> = ({ bookTheme, ...rest }) => {
  return <BaseElectrochemicalCellView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
