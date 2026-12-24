"use client";

import type { FC } from "react";
import {
  PeriodicTableHighlightView as BasePeriodicTableHighlightView,
  type PeriodicTableHighlightViewProps as BasePeriodicTableHighlightViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookPeriodicTableHighlightProps = Omit<BasePeriodicTableHighlightViewProps, "theme"> & BookDomainBaseProps;

export const BookPeriodicTableHighlight: FC<BookPeriodicTableHighlightProps> = ({ bookTheme, ...rest }) => {
  return <BasePeriodicTableHighlightView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
