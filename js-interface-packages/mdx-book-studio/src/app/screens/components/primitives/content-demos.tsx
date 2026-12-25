import type { ReactElement } from "react";
import { CodeView } from "../../../../lib/primitives/code/index";
import {
  BookBeforeAfterCompare,
  VideoPlayer,
} from "../../../../lib/primitives/media/index";
import { BookSurfaceCard } from "../../../../lib/primitives/surfaces/index";
import {
  BookAnnotatedEquation,
  BookEquationDerivation,
  BookRichMathText,
  BookScientificNumber,
} from "../../../../lib/primitives/typography/index";

/** Mẫu dựng của nhóm typography, code, media, surfaces, theo id trong catalog/primitives/content.ts. */
export const CONTENT_PRIMITIVE_DEMOS: Record<string, () => ReactElement> = {
  BookRichMathText: () => <BookRichMathText content="Định lý **Pythagore**: $a^2 + b^2 = c^2$." />,
  BookScientificNumber: () => <BookScientificNumber label="Số Avogadro" value="6.022" exponent={23} unit="mol⁻¹" />,
  BookAnnotatedEquation: () => <BookAnnotatedEquation title="Hệ thức Einstein" latex="E = mc^2" annotations={[{ symbol: "E", meaning: "Năng lượng" }, { symbol: "m", meaning: "Khối lượng" }]} />,
  BookEquationDerivation: () => <BookEquationDerivation title="Giải phương trình" steps={[{ latex: "2x + 4 = 10", reason: "Đề bài" }, { latex: "x = 3", reason: "Kết quả", highlight: true }]} />,
  BookBeforeAfterCompare: () => <BookBeforeAfterCompare before="Chưa chuẩn hóa" after="Đã chuẩn hóa NFC" caption="So sánh" />,
  BookSurfaceCard: () => <BookSurfaceCard>Nội dung thẻ bề mặt sách.</BookSurfaceCard>,
  CodeView: () => (
    <CodeView
      node={{
        type: "code",
        language: "typescript",
        lines: [
          [
            { text: "export function " },
            { kind: "function", text: "derivative" },
            { text: "(x: number): number {" },
          ],
          [
            { text: "  return " },
            { kind: "number", text: "3" },
            { text: " * x * x - " },
            { kind: "number", text: "3" },
            { text: ";" },
          ],
          [{ text: "}" }],
        ],
      }}
    />
  ),
  BookImage: () => (
    <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
      <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<BookImage />"}</div>
      <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
        Ảnh minh họa kích thước gốc 800×450 (lazy loading, decoding=async, bắt buộc qua <code>assetUrl</code>).
      </p>
    </div>
  ),
  AudioView: () => (
    <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
      <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<AudioView />"}</div>
      <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
        Hỗ trợ controls chuẩn trình duyệt, chỉ tải khi bấm phát, kèm <code>&lt;details&gt; Bản ghi lời</code>.
      </p>
    </div>
  ),
  SimulationView: () => (
    <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
      <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<SimulationView />"}</div>
      <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
        Iframe cách ly an toàn qua <code>sandbox=&quot;allow-scripts&quot;</code>, phục vụ bài thí nghiệm tương tác.
      </p>
    </div>
  ),
  VideoPlayer: () => (
    <VideoPlayer
      embedUrl="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
      name="Bài giảng minh họa"
      summary={<span><strong>Video minh họa:</strong> Bấm để mở khung phát</span>}
    />
  ),
  VideoView: () => (
    <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
      <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<VideoView />"}</div>
      <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
        Tự dựng URL nhúng an toàn (youtube-nocookie / player.vimeo) và liên kết mở ngoài.
      </p>
    </div>
  ),
};
