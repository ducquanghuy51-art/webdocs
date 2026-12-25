"use client";

import type { FC } from "react";
import {
  RayOpticsBenchView as BaseRayOpticsBenchView,
  type RayOpticsBenchViewProps as BaseRayOpticsBenchViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookRayOpticsBenchProps = Omit<BaseRayOpticsBenchViewProps, "theme"> & BookDomainBaseProps;

export const BookRayOpticsBench: FC<BookRayOpticsBenchProps> = ({ bookTheme, ...rest }) => {
  return <BaseRayOpticsBenchView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
