"use client";

import type { FC } from "react";
import {
  ElectricCircuitView as BaseElectricCircuitView,
  type ElectricCircuitViewProps as BaseElectricCircuitViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookElectricCircuitProps = Omit<BaseElectricCircuitViewProps, "theme"> & BookDomainBaseProps;

export const BookElectricCircuit: FC<BookElectricCircuitProps> = ({ bookTheme, ...rest }) => {
  return <BaseElectricCircuitView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
