"use client";

import type { FC } from "react";
import {
  RiemannSumView as BaseRiemannSumView,
  type RiemannSumViewProps as BaseRiemannSumViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookRiemannSumProps = Omit<BaseRiemannSumViewProps, "theme"> & BookDomainBaseProps;

export const BookRiemannSum: FC<BookRiemannSumProps> = ({ bookTheme, ...rest }) => {
  return <BaseRiemannSumView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
