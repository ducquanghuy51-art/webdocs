"use client";

import type { FC } from "react";
import {
  BohrAtomView as BaseBohrAtomView,
  type BohrAtomViewProps as BaseBohrAtomViewProps,
} from "@webdocs/domain-visuals/chemistry";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookBohrAtomProps = Omit<BaseBohrAtomViewProps, "theme"> & BookDomainBaseProps;

export const BookBohrAtom: FC<BookBohrAtomProps> = ({ bookTheme, ...rest }) => {
  return <BaseBohrAtomView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
