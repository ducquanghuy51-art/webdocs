"use client";

import type { FC } from "react";
import {
  HypothesisTestStageView as BaseHypothesisTestStageView,
  type HypothesisTestStageViewProps as BaseHypothesisTestStageViewProps,
} from "@webdocs/domain-visuals/charts";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookHypothesisTestStageProps = Omit<BaseHypothesisTestStageViewProps, "theme"> & BookDomainBaseProps;

export const BookHypothesisTestStage: FC<BookHypothesisTestStageProps> = ({ bookTheme, ...rest }) => {
  return <BaseHypothesisTestStageView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
