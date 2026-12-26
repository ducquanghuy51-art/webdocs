import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTheoryStyles, TheoryItems, TheoryText } from "./book-theory-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookTheoremProofProfile } from "./book-theorem-proof-profile.ts";

export type BookTheoremProofSectionProps = TemplateProps<"book", "theorem-proof">;

export function BookTheoremProofSection(props: BookTheoremProofSectionProps) {
  return (
    <BookTemplateSection
      profile={bookTheoremProofProfile}
      props={{ ...props, style: { breakInside: "auto", ...props.style } }}
      eyebrow="Định lý"
      body={() => (
        <>
          <BookTheoryStyles />
          <div data-part="theory-band">
            <TheoryText text={props.statement} />
          </div>
          <details open data-part="theory-proof">
            <summary style={{ cursor: "pointer", fontWeight: 700, breakAfter: "avoid" }}>Chứng minh</summary>
            {props.lead ? <TheoryText text={props.lead} /> : null}
            <TheoryItems items={props.proofSteps} />
            <div style={{ textAlign: "right" }} aria-label="Hết chứng minh">
              ∎
            </div>
          </details>
        </>
      )}
    />
  );
}
