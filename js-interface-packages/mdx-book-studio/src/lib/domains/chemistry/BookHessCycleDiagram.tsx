"use client";

import type { FC } from "react";
import {
  HessCycleDiagramView as BaseHessCycleDiagramView,
  type HessCycleDiagramViewProps as BaseHessCycleDiagramViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookHessCycleDiagramProps = Omit<BaseHessCycleDiagramViewProps, "theme"> &
  BookDomainBaseProps;

export const BookHessCycleDiagram: FC<BookHessCycleDiagramProps> = ({ bookTheme, ...rest }) => {
  return <BaseHessCycleDiagramView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
