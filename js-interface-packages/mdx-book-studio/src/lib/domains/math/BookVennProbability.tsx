"use client";

import type { FC } from "react";
import {
  VennProbabilityView as BaseVennProbabilityView,
  type VennProbabilityViewProps as BaseVennProbabilityViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookVennProbabilityProps = Omit<BaseVennProbabilityViewProps, "theme"> &
  BookDomainBaseProps;

export const BookVennProbability: FC<BookVennProbabilityProps> = ({ bookTheme, ...rest }) => {
  return <BaseVennProbabilityView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
