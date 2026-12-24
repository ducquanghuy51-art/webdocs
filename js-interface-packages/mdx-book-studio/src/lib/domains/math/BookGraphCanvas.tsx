"use client";

import type { FC } from "react";
import {
  GraphCanvasView as BaseGraphCanvasView,
  type GraphCanvasViewProps as BaseGraphCanvasViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookGraphCanvasProps = Omit<BaseGraphCanvasViewProps, "theme"> & BookDomainBaseProps;

export const BookGraphCanvas: FC<BookGraphCanvasProps> = ({ bookTheme, ...rest }) => {
  return <BaseGraphCanvasView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
