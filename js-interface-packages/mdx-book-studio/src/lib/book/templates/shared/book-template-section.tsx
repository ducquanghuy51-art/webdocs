// Template sách đã có hồ sơ: kiểm dữ liệu theo hợp đồng rồi mới dựng. Sai thì nêu từng trường,
// không tự thay bằng dữ liệu mẫu.
import {
  checkTemplateProps,
  type BookTemplateBaseProps,
  templateComponentName,
  type ContractIssue,
  type TemplateId,
  type TemplateProfile,
  type TemplateProps,
} from "@webdocs/domain-visuals/contracts";
import type { ReactNode } from "react";

import { BookCallout } from "../../../primitives/overlays/BookCallout.tsx";
import { BookTemplateFrame } from "./book-template-frame.tsx";

export function BookTemplateIssues({ id, issues }: { id: TemplateId; issues: readonly ContractIssue[] }) {
  return (
    <div role="alert" data-part="template-issues">
      <BookCallout tone="danger" title={`Không dựng được ${templateComponentName("book", id)}`}>
        <ul>
          {issues.map((issue, index) => (
            <li key={index}>
              <code>{issue.path}</code>: {issue.message}
            </li>
          ))}
        </ul>
      </BookCallout>
    </div>
  );
}

export interface BookTemplateSectionProps<Id extends TemplateId> {
  profile: TemplateProfile<"book", Id>;
  props: TemplateProps<"book", Id>;
  /** Nhãn trên tiêu đề khi người viết không ghi `eyebrow`. */
  eyebrow: string;
  /** Chỉ gọi khi dữ liệu đạt. */
  body: () => ReactNode;
}

export function BookTemplateSection<Id extends TemplateId>({ profile, props, eyebrow, body }: BookTemplateSectionProps<Id>) {
  const values = props as unknown as Readonly<Record<string, unknown>>;
  const issues = checkTemplateProps("book", profile.id, values, profile.overflow.strategy === "error" ? profile.capacity : {});
  if (issues.length > 0) return <BookTemplateIssues id={profile.id} issues={issues} />;
  const base = props as unknown as BookTemplateBaseProps;
  return (
    <BookTemplateFrame
      id={profile.id}
      anchorId={base.anchorId}
      eyebrow={base.eyebrow ?? eyebrow}
      title={base.title}
      subtitle={base.subtitle}
      highlights={base.highlights}
      caption={base.caption}
      footer={base.footer}
      style={base.style}
    >
      {body()}
      {base.children}
    </BookTemplateFrame>
  );
}
