"use client";

import type { FC } from "react";
import {
  CodeDiffView as BaseCodeDiffView,
  type CodeDiffViewProps as BaseCodeDiffViewProps,
} from "@webdocs/domain-visuals/code";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookCodeDiffProps = Omit<BaseCodeDiffViewProps, "theme"> & BookDomainBaseProps;

export const BookCodeDiff: FC<BookCodeDiffProps> = ({ bookTheme, ...rest }) => {
  return <BaseCodeDiffView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
