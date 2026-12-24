"use client";

import type { FC } from "react";
import {
  SpringOscillatorView as BaseSpringOscillatorView,
  type SpringOscillatorViewProps as BaseSpringOscillatorViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookSpringOscillatorProps = Omit<BaseSpringOscillatorViewProps, "theme"> & BookDomainBaseProps;

export const BookSpringOscillator: FC<BookSpringOscillatorProps> = ({ bookTheme, ...rest }) => {
  return <BaseSpringOscillatorView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
