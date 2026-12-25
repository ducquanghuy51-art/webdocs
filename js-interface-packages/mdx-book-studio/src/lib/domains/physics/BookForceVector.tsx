"use client";

import type { FC } from "react";
import {
  ForceVectorView as BaseForceVectorView,
  type ForceVectorViewProps as BaseForceVectorViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookForceVectorProps = Omit<BaseForceVectorViewProps, "theme"> & BookDomainBaseProps;

export const BookForceVector: FC<BookForceVectorProps> = ({ bookTheme, ...rest }) => {
  return <BaseForceVectorView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
