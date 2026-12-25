"use client";

import type { FC } from "react";
import {
  ProbabilityTreeView as BaseProbabilityTreeView,
  type ProbabilityTreeViewProps as BaseProbabilityTreeViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookProbabilityTreeProps = Omit<BaseProbabilityTreeViewProps, "theme"> &
  BookDomainBaseProps;

export const BookProbabilityTree: FC<BookProbabilityTreeProps> = ({ bookTheme, ...rest }) => {
  return <BaseProbabilityTreeView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
