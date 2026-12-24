"use client";

import type { FC } from "react";
import {
  EnergyProfileView as BaseEnergyProfileView,
  type EnergyProfileViewProps as BaseEnergyProfileViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookEnergyProfileProps = Omit<BaseEnergyProfileViewProps, "theme"> & BookDomainBaseProps;

export const BookEnergyProfile: FC<BookEnergyProfileProps> = ({ bookTheme, ...rest }) => {
  return <BaseEnergyProfileView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
