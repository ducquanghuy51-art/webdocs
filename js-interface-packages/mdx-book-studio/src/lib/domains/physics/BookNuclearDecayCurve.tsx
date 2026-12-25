"use client";

import type { FC } from "react";
import {
  NuclearDecayCurveView as BaseNuclearDecayCurveView,
  type NuclearDecayCurveViewProps as BaseNuclearDecayCurveViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookNuclearDecayCurveProps = Omit<BaseNuclearDecayCurveViewProps, "theme"> &
  BookDomainBaseProps;

export const BookNuclearDecayCurve: FC<BookNuclearDecayCurveProps> = ({ bookTheme, ...rest }) => {
  return <BaseNuclearDecayCurveView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
