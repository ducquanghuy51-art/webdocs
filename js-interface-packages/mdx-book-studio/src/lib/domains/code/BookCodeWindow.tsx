"use client";

import type { FC } from "react";
import {
  CodeWindowView as BaseCodeWindowView,
  type CodeWindowViewProps as BaseCodeWindowViewProps,
} from "@webdocs/domain-visuals/code";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookCodeWindowProps = Omit<BaseCodeWindowViewProps, "theme"> & BookDomainBaseProps;

export const BookCodeWindow: FC<BookCodeWindowProps> = ({ bookTheme, ...rest }) => {
  return <BaseCodeWindowView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
