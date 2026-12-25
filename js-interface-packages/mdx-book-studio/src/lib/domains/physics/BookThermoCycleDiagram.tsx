"use client";

import type { FC } from "react";
import {
  ThermoCycleDiagramView as BaseThermoCycleDiagramView,
  type ThermoCycleDiagramViewProps as BaseThermoCycleDiagramViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookThermoCycleDiagramProps = Omit<BaseThermoCycleDiagramViewProps, "theme"> & BookDomainBaseProps;

export const BookThermoCycleDiagram: FC<BookThermoCycleDiagramProps> = ({ bookTheme, ...rest }) => {
  return <BaseThermoCycleDiagramView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
