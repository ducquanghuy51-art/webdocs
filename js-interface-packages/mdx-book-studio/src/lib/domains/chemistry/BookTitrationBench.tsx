"use client";

import type { FC } from "react";
import {
  TitrationBenchView as BaseTitrationBenchView,
  type TitrationBenchViewProps as BaseTitrationBenchViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookTitrationBenchProps = Omit<BaseTitrationBenchViewProps, "theme"> & BookDomainBaseProps;

export const BookTitrationBench: FC<BookTitrationBenchProps> = ({ bookTheme, ...rest }) => {
  return <BaseTitrationBenchView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
