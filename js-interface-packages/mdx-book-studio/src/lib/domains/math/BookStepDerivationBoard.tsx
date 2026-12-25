"use client";

import type { FC } from "react";
import {
  StepDerivationBoardView as BaseStepDerivationBoardView,
  type StepDerivationBoardViewProps as BaseStepDerivationBoardViewProps,
} from "@webdocs/domain-visuals/math";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookStepDerivationBoardProps = Omit<BaseStepDerivationBoardViewProps, "theme"> & BookDomainBaseProps;

export const BookStepDerivationBoard: FC<BookStepDerivationBoardProps> = ({ bookTheme, ...rest }) => {
  return <BaseStepDerivationBoardView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
