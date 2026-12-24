"use client";

import type { FC } from "react";
import {
  WaveInterferenceView as BaseWaveInterferenceView,
  type WaveInterferenceViewProps as BaseWaveInterferenceViewProps,
} from "@webdocs/domain-visuals/physics";
import { useResolvedBookDomainTheme, type BookDomainBaseProps } from "../shared/theme.ts";

export type BookWaveInterferenceProps = Omit<BaseWaveInterferenceViewProps, "theme"> & BookDomainBaseProps;

export const BookWaveInterference: FC<BookWaveInterferenceProps> = ({ bookTheme, ...rest }) => {
  return <BaseWaveInterferenceView theme={useResolvedBookDomainTheme(bookTheme)} {...rest} />;
};
