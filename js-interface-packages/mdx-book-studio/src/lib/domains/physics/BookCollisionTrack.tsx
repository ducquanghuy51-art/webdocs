"use client";

import type { FC } from "react";
import {
  CollisionTrackView as BaseCollisionTrackView,
  type CollisionTrackViewProps as BaseCollisionTrackViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookCollisionTrackProps = Omit<BaseCollisionTrackViewProps, "theme"> & BookDomainBaseProps;

export const BookCollisionTrack: FC<BookCollisionTrackProps> = ({ bookTheme, ...rest }) => {
  return <BaseCollisionTrackView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
