import type { TemplateProps } from "@webdocs/domain-visuals/contracts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { BookAnalysisStyles, toPrimitiveItem } from "./book-analysis-shared.tsx";
import { bookSplitComparisonProfile } from "./book-split-comparison-profile.ts";

export type BookSplitComparisonSectionProps = TemplateProps<"book", "split-comparison">;

export function BookSplitComparisonSection(props: BookSplitComparisonSectionProps) {
  return (
    <>
      <BookAnalysisStyles />
      <BookTemplateSection
        profile={bookSplitComparisonProfile}
        props={props}
        eyebrow="Đối chiếu"
        body={() => {
          const sides = [props.left, props.right].map(toPrimitiveItem);
          return (
            <table data-part="compare-table">
              <colgroup>
                <col data-part="compare-col-term" />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <td />
                  {sides.map((side, index) => (
                    <th key={index} scope="col">
                      <span data-part="compare-name">
                        <BookText text={side.title} />
                      </span>
                      {side.detail ? (
                        <span data-part="compare-note">
                          <BookText text={side.detail} />
                        </span>
                      ) : null}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {props.rows.map((row, index) => (
                  <tr key={index}>
                    <th scope="row">
                      <BookText text={row.criterion} />
                    </th>
                    {[row.left, row.right].map((cell, side) => (
                      <td key={side}>
                        {/* Màn hẹp không còn cột nên mỗi ô ghi lại tên phương án. */}
                        <span data-part="compare-side">
                          <BookText text={sides[side]!.title} />
                        </span>
                        <BookText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }}
      />
    </>
  );
}
