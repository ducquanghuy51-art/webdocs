"use client";

import type { FC } from "react";
import {
  EnergyLevelView as BaseEnergyLevelView,
  type EnergyLevelViewProps as BaseEnergyLevelViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookEnergyLevelProps = Omit<BaseEnergyLevelViewProps, "theme"> & BookDomainBaseProps;

export const BookEnergyLevel: FC<BookEnergyLevelProps> = ({ bookTheme, ...rest }) => {
  return <BaseEnergyLevelView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
