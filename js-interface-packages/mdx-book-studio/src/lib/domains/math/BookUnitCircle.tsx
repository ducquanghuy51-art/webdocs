"use client";

import type { FC } from "react";
import {
  UnitCircleView as BaseUnitCircleView,
  type UnitCircleViewProps as BaseUnitCircleViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookUnitCircleProps = Omit<BaseUnitCircleViewProps, "theme"> & BookDomainBaseProps;

export const BookUnitCircle: FC<BookUnitCircleProps> = ({ bookTheme, ...rest }) => {
  return <BaseUnitCircleView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
