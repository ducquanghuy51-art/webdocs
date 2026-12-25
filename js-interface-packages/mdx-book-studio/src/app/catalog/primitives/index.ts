import { CORE_PRIMITIVES, CORE_PRIMITIVE_NAMES, type CorePrimitiveName } from "@webdocs/domain-visuals/contracts";
import { CONTENT_PRIMITIVES } from "./content";
import { STRUCTURE_PRIMITIVES } from "./structure";
import type { PrimitiveCatalogItem } from "./types";

export type { PrimitiveCatalogItem } from "./types";

/** Khối trùng tên gốc với hợp đồng là khối lõi; còn lại là đặc thù của MDX-Book. */
const coreName = (id: string) => id.replace(/^Book/, "") as CorePrimitiveName;

export const corePrimitive = (id: string) => (CORE_PRIMITIVE_NAMES.includes(coreName(id)) ? CORE_PRIMITIVES[coreName(id)] : undefined);

/** Khối lõi theo thứ tự của hợp đồng, rồi tới khối đặc thù theo thứ tự khai. */
const order = (id: string) => (corePrimitive(id) ? CORE_PRIMITIVE_NAMES.indexOf(coreName(id)) : CORE_PRIMITIVE_NAMES.length);

export const PRIMITIVE_CATALOG: readonly PrimitiveCatalogItem[] = [...CONTENT_PRIMITIVES, ...STRUCTURE_PRIMITIVES].sort(
  (a, b) => order(a.id) - order(b.id),
);
