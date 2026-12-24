"use client";

import type { FC } from "react";
import {
  NumberLineView as BaseNumberLineView,
  type NumberLineViewProps as BaseNumberLineViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookNumberLineProps = Omit<BaseNumberLineViewProps, "theme"> & BookDomainBaseProps;

export const BookNumberLine: FC<BookNumberLineProps> = ({ bookTheme, ...rest }) => {
  return <BaseNumberLineView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
