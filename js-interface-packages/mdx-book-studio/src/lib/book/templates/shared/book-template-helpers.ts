import type { CSSProperties, FC, ReactNode } from "react";
import type { TemplatePurposeGroup } from "@webdocs/domain-visuals/schemas";

export interface BookSectionTemplateBaseProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  highlights?: ReadonlyArray<string>;
  caption?: string;
  footer?: ReactNode;
  style?: CSSProperties;
  children?: ReactNode;
}

export interface BookTemplateRegistryEntry {
  purpose: string;
  group: TemplatePurposeGroup;
  label: string;
  viLabel: string;
  componentName: string;
  component: FC<BookSectionTemplateBaseProps>;
}
