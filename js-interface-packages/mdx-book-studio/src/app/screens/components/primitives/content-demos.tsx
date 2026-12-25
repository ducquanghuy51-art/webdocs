import type { ReactElement } from "react";
import { BookCodeBlock } from "../../../../lib/primitives/code/index";
import {
  BookBeforeAfterCompare,
  BookMediaFrame,
  BookVideoPlayer,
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
  BookRichMathText: () => <BookRichMathText content={"Định lý **Pythagore**: ==bình phương cạnh huyền== bằng tổng bình phương hai cạnh góc vuông. $$a^2 + b^2 = c^2$$"} />,
  BookScientificNumber: () => (
    <div style={{ display: "grid", gap: 8, justifyItems: "start" }}>
      <BookScientificNumber title="Số Avogadro" value={6.022e23} exponent={23} decimals={3} unit="mol⁻¹" />
      <BookScientificNumber title="Hằng số hấp dẫn" value={6.6743e-11} exponent={-11} uncertainty={1.5e-15} decimals={5} unit="N·m²/kg²" />
      <BookScientificNumber title="Nhiệt độ phòng" value={20} rangeEnd={25} decimals={0} unit="°C" caption="Khoảng thường dùng khi tra bảng." />
    </div>
  ),
  BookAnnotatedEquation: () => (
    <BookAnnotatedEquation
      title="Vận tốc trung bình"
      latex="v_{tb} = \frac{\Delta s}{\Delta t}"
      annotations={[
        { symbolLatex: "v_{tb}", meaning: "Vận tốc trung bình trên đoạn đường đang xét", unit: "m/s", seriesIndex: 1 },
        { symbolLatex: "\\Delta s", meaning: "Quãng đường đi được", unit: "m", seriesIndex: 2 },
        { symbolLatex: "\\Delta t", meaning: "Khoảng thời gian", unit: "s", seriesIndex: 3 },
      ]}
      caption="Ba đại lượng phải cùng hệ đơn vị."
    />
  ),
  BookEquationDerivation: () => (
    <BookEquationDerivation
      title="Công thức nghiệm của phương trình bậc hai"
      steps={[
        { latex: "ax^2 + bx + c &= 0", detail: "Với a khác 0" },
        { latex: "\\left(x + \\frac{b}{2a}\\right)^2 &= \\frac{b^2 - 4ac}{4a^2}", detail: "Tách bình phương đủ" },
        { latex: "x &= \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", detail: "Khai căn khi biệt thức không âm", emphasis: true },
      ]}
    />
  ),
  BookBeforeAfterCompare: () => <BookBeforeAfterCompare title="Chuẩn hóa chuỗi tiếng Việt" before="Chưa chuẩn hóa" after="Đã chuẩn hóa NFC" caption="So sánh" />,
  BookSurfaceCard: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <BookSurfaceCard title="Ghi nhớ">Nội dung thẻ bề mặt sách.</BookSurfaceCard>
      <BookSurfaceCard variant="elevated">Thẻ nổi hơn nền trang.</BookSurfaceCard>
      <BookSurfaceCard variant="outline" tone="warning" title="Dễ nhầm">Thẻ có sắc thái cảnh báo.</BookSurfaceCard>
    </div>
  ),
  BookCodeBlock: () => (
    <BookCodeBlock
      title="derivative.ts"
      language="typescript"
      code={"export function derivative(x: number): number {\n  // Đạo hàm của x^3 - 3x\n  return 3 * x * x - 3;\n}"}
      highlightLines="3"
      showLineNumbers
      caption="Dòng được tô là công thức đạo hàm."
    />
  ),
  BookMediaFrame: () => (
    <BookMediaFrame title="Đồ thị parabol" aspectRatio="16 / 9" caption="Hình vẽ tự dựng đặt trong khung." source="Ví dụ minh họa">
      <svg role="img" aria-label="Parabol y = x²" viewBox="0 0 160 90" width="100%" height="100%" fill="none" stroke="var(--theme-accent)" strokeWidth="2">
        <path d="M10 80H150M80 85V5" stroke="var(--theme-axis)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d="M40 10Q80 150 120 10" vectorEffect="non-scaling-stroke" />
      </svg>
    </BookMediaFrame>
  ),
  BookAudioView: () => (
    <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
      <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<BookAudioView />"}</div>
      <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
        Hỗ trợ controls chuẩn trình duyệt, chỉ tải khi bấm phát, kèm <code>&lt;details&gt; Bản ghi lời</code>.
      </p>
    </div>
  ),
  BookSimulationView: () => (
    <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
      <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<BookSimulationView />"}</div>
      <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
        Iframe cách ly an toàn qua <code>sandbox=&quot;allow-scripts&quot;</code>, phục vụ bài thí nghiệm tương tác.
      </p>
    </div>
  ),
  BookVideoPlayer: () => (
    <BookVideoPlayer
      embedUrl="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
      name="Bài giảng minh họa"
      summary={<span><strong>Video minh họa:</strong> Bấm để mở khung phát</span>}
    />
  ),
  BookVideoView: () => (
    <div style={{ padding: 14, borderRadius: 10, border: "1px dashed var(--ws-border)", background: "var(--ws-bg-muted)" }}>
      <div className="ws-mono" style={{ fontSize: 12, fontWeight: 700, color: "var(--ws-brand)" }}>{"<BookVideoView />"}</div>
      <p style={{ margin: "6px 0 0", fontSize: 12.5, color: "var(--ws-ink-2)" }}>
        Tự dựng URL nhúng an toàn (youtube-nocookie / player.vimeo) và liên kết mở ngoài.
      </p>
    </div>
  ),
};
