import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookQuoteBlock } from "../../../primitives/overlays/book-quote-block.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { BookTheoryStyles } from "./book-theory-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookKeyTakeawayQuoteProfile } from "./book-key-takeaway-quote-profile.ts";

export type BookKeyTakeawayQuoteSectionProps = TemplateProps<"book", "key-takeaway-quote">;

export function BookKeyTakeawayQuoteSection(props: BookKeyTakeawayQuoteSectionProps) {
  return (
    <BookTemplateSection
      profile={bookKeyTakeawayQuoteProfile}
      props={props}
      eyebrow="Ghi nhớ"
      body={() => (
        <>
          <BookTheoryStyles />
          <BookQuoteBlock
            quote={<BookText text={props.quote} />}
            author={props.author ? <BookText text={props.author} /> : undefined}
            source={props.source ? <BookText text={props.source} /> : undefined}
            style={{ fontSize: "1.15em", maxWidth: "none" }}
          />
        </>
      )}
    />
  );
}
