"use client";

import type { FC } from "react";
import {
  GeometryCanvasView as BaseGeometryCanvasView,
  type GeometryCanvasViewProps as BaseGeometryCanvasViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookGeometryCanvasProps = Omit<BaseGeometryCanvasViewProps, "theme"> & BookDomainBaseProps;

export const BookGeometryCanvas: FC<BookGeometryCanvasProps> = ({ bookTheme, ...rest }) => {
  return <BaseGeometryCanvasView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
