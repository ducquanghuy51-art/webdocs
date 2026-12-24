"use client";

import type { FC } from "react";
import {
  PhasorDiagramView as BasePhasorDiagramView,
  type PhasorDiagramViewProps as BasePhasorDiagramViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookPhasorDiagramProps = Omit<BasePhasorDiagramViewProps, "theme"> &
  BookDomainBaseProps;

export const BookPhasorDiagram: FC<BookPhasorDiagramProps> = ({ bookTheme, ...rest }) => {
  return <BasePhasorDiagramView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
