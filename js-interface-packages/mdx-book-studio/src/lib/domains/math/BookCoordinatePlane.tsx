"use client";

import type { FC } from "react";
import {
  CoordinatePlaneView as BaseCoordinatePlaneView,
  type CoordinatePlaneViewProps as BaseCoordinatePlaneViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookCoordinatePlaneProps = Omit<BaseCoordinatePlaneViewProps, "theme"> & BookDomainBaseProps;

export const BookCoordinatePlane: FC<BookCoordinatePlaneProps> = ({ bookTheme, ...rest }) => {
  return <BaseCoordinatePlaneView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
