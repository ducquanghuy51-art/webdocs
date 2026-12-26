import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookCallout } from "../../../primitives/overlays/BookCallout.tsx";
import { BookTheoryStyles, TheoryItems, TheoryLabel, TheoryText } from "./book-theory-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookTheoremCorollaryProfile } from "./book-theorem-corollary-profile.ts";

export type BookTheoremCorollarySectionProps = TemplateProps<"book", "theorem-corollary-edge">;

export function BookTheoremCorollarySection(props: BookTheoremCorollarySectionProps) {
  return (
    <BookTemplateSection
      profile={bookTheoremCorollaryProfile}
      props={{ ...props, style: { breakInside: "auto", ...props.style } }}
      eyebrow="Định lý và hệ quả"
      body={() => (
        <>
          <BookTheoryStyles />
          <div data-part="theory-band">
            <TheoryText text={props.statement} />
          </div>
          {props.conditions?.length ? (
            <div>
              <TheoryLabel>Điều kiện</TheoryLabel>
              <ul data-part="theory-conditions">
                {props.conditions.map((condition, index) => (
                  <li key={index}>
                    <TheoryText text={condition} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <TheoryLabel>Hệ quả</TheoryLabel>
            <TheoryItems items={props.corollaries} />
          </div>
          {props.counterexample ? (
            <BookCallout tone="warning" title="Phản ví dụ">
              <TheoryText text={props.counterexample} />
            </BookCallout>
          ) : null}
        </>
      )}
    />
  );
}
