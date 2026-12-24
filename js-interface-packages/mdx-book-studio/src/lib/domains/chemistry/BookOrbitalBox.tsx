"use client";

import type { FC } from "react";
import {
  OrbitalBoxView as BaseOrbitalBoxView,
  type OrbitalBoxViewProps as BaseOrbitalBoxViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookOrbitalBoxProps = Omit<BaseOrbitalBoxViewProps, "theme"> & BookDomainBaseProps;

export const BookOrbitalBox: FC<BookOrbitalBoxProps> = ({ bookTheme, ...rest }) => {
  return <BaseOrbitalBoxView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
