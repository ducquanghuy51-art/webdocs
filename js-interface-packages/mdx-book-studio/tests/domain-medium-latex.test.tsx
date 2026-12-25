import React, { type ComponentType } from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { DOMAIN_CATALOG_METADATA } from "@webdocs/domain-visuals/catalog";
import { getCoreRenderer } from "@webdocs/domain-visuals/renderers";

import * as domains from "../src/lib/domains/index.ts";

const wrappers = domains as unknown as Record<string, ComponentType<object>>;

describe("vỏ hình của sách", () => {
  it("mọi vỏ truyền medium book và vẽ công thức bằng KaTeX", () => {
    const wrong = DOMAIN_CATALOG_METADATA.filter(({ id, defaultProps }) => {
      const Wrapper = wrappers[`Book${id.replace(/View$/, "")}`];
      const Renderer = getCoreRenderer(id)!;
      const expected = renderToStaticMarkup(
        <Renderer {...defaultProps} theme="blueprint" edition="screen" medium="book" latexMode="svg-foreign-object" />,
      );
      return renderToStaticMarkup(<Wrapper {...defaultProps} {...{ bookTheme: "blueprint" }} />) !== expected;
    }).map((item) => item.id);
    expect(wrong).toEqual([]);
  });
});
