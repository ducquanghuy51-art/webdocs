"use client";

import type { FC } from "react";
import {
  MoleculeDiagramView as BaseMoleculeDiagramView,
  type MoleculeDiagramViewProps as BaseMoleculeDiagramViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookMoleculeDiagramProps = Omit<BaseMoleculeDiagramViewProps, "theme"> & BookDomainBaseProps;

export const BookMoleculeDiagram: FC<BookMoleculeDiagramProps> = ({ bookTheme, ...rest }) => {
  return <BaseMoleculeDiagramView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
