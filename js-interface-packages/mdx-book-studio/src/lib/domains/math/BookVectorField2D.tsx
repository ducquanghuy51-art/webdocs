"use client";

import type { FC } from "react";
import {
  VectorField2DView as BaseVectorField2DView,
  type VectorField2DViewProps as BaseVectorField2DViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookVectorField2DProps = Omit<BaseVectorField2DViewProps, "theme"> & BookDomainBaseProps;

export const BookVectorField2D: FC<BookVectorField2DProps> = ({ bookTheme, ...rest }) => {
  return <BaseVectorField2DView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
