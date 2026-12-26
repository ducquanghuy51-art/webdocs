import type { ReactNode } from "react";

import type { ContentBlock } from "../../../../schema/document.ts";
import { BookImage } from "../../../primitives/media/book-image.tsx";
import { BookAudioView } from "../../../primitives/media/audio-view.tsx";
import { FastSceneView } from "../../../compute/views/fast-scene-view.tsx";
import { DomainFigureView } from "../../../domains/index.ts";
import type { AssetUrl, MediaUrl, SimulationUrl } from "../../../core/links/links.ts";
import { BookVideoView } from "../../../primitives/media/video-view.tsx";
import { BookSimulationView } from "../../../primitives/media/simulation-view.tsx";

interface BlockViewProps {
  block: ContentBlock;
  title: ReactNode;
  children: ReactNode;
  /** Phần đứng sau thân khối, ví dụ gợi ý và lời giải của bài tập. */
  after?: ReactNode;
  /** Chỉ khối Figure dùng ảnh có sẵn cần tới. */
  assetUrl?: AssetUrl;
  simulationUrl?: SimulationUrl;
  mediaUrl?: MediaUrl;
}

/** Hình được phóng tối đa chừng này lần cỡ gốc: chữ 11 đơn vị trong hình thành khoảng 16px. */
const FIGURE_SCALE = 1.5;

const heading = (block: ContentBlock) =>
  block.number ? `${block.label} ${block.number}` : block.label;

/** Nhãn, tên và mức độ. Ngoặc quanh tên do theme thêm. */
function headParts(block: ContentBlock, title: ReactNode) {
  return (
    <>
      <span data-part="label">{heading(block)}</span>
      {/* Dấu cách nằm ngoài phần tên, để ngoặc do theme thêm ôm sát tên. */}
      {block.title ? (
        <>
          {" "}
          <span data-part="title">{title}</span>
        </>
      ) : null}
      {block.levelLabel ? <span data-part="level"> · {block.levelLabel}</span> : null}
    </>
  );
}

/** Khung của một khối. Kiểu dáng do theme quyết, bám vào data-block và data-part. */
export function BookBlockView({ block, title, children, after, assetUrl, simulationUrl, mediaUrl }: BlockViewProps) {
  const kind = block.tag.toLowerCase();

  // Chứng minh thu gọn được, mở sẵn; trình duyệt lo bàn phím và trạng thái đóng mở.
  if (block.tag === "Proof") {
    return (
      <details id={block.id} data-block={kind} open>
        <summary data-part="summary">{headParts(block, title)}</summary>
        <div data-part="body">{children}</div>
      </details>
    );
  }
  if (block.tag === "Equation") {
    return (
      <div id={block.id} data-block={kind}>
        <div data-part="body">{children}</div>
        <span data-part="number">({block.number})</span>
      </div>
    );
  }
  // Thuật toán từng bước là danh sách có thứ tự; số bước do trình duyệt đánh.
  if (block.tag === "Steps") {
    return (
      <div data-block={kind}>
        {block.title ? (
          <div data-part="head">
            <span data-part="title">{title}</span>
          </div>
        ) : null}
        <ol data-part="body">{children}</ol>
      </div>
    );
  }
  if (block.tag === "Step") {
    return (
      <li data-block={kind}>
        <div data-part="body">{children}</div>
      </li>
    );
  }
  // Lời đề từ và đoạn dẫn nhập không có nhãn: chúng được nhận ra bằng cách trình bày.
  if (block.tag === "Epigraph") {
    return (
      <blockquote data-block={kind}>
        <div data-part="body">{children}</div>
        {block.source ? <p data-part="source">{block.source}</p> : null}
      </blockquote>
    );
  }
  if (block.tag === "Lead") {
    return (
      <div data-block={kind}>
        <div data-part="body">{children}</div>
      </div>
    );
  }
  if (block.tag === "Audio" && block.audio) {
    return (
      <BookAudioView block={block} title={title} mediaUrl={mediaUrl}>
        {children}
      </BookAudioView>
    );
  }
  if (block.tag === "Video" && block.video) {
    return (
      <BookVideoView block={block} title={title}>
        {children}
      </BookVideoView>
    );
  }
  if (block.tag === "Simulation" && block.simulation) {
    return (
      <BookSimulationView block={block} title={title} simulationUrl={simulationUrl}>
        {children}
      </BookSimulationView>
    );
  }
  if (block.tag === "FastFigure" && block.fastScene) {
    return (
      <figure id={block.id} data-block="figure" data-fast-figure={block.fastScene.engine}>
        <FastSceneView fastScene={block.fastScene} />
        <figcaption data-part="caption">
          <span data-part="label">{heading(block)}</span>
          {block.fastScene.caption ? (
            <div data-part="body">{block.fastScene.caption}</div>
          ) : block.children.length ? (
            <div data-part="body">{children}</div>
          ) : null}
        </figcaption>
      </figure>
    );
  }
  if (block.tag === "DomainFigure" && block.domainFigure) {
    return (
      <figure id={block.id} data-block="figure" data-domain-figure={block.domainFigure.domain}>
        <DomainFigureView domainFigure={block.domainFigure} />
        <figcaption data-part="caption">
          <span data-part="label">{heading(block)}</span>
          {block.domainFigure.caption ? (
            <div data-part="body">{block.domainFigure.caption}</div>
          ) : block.children.length ? (
            <div data-part="body">{children}</div>
          ) : null}
        </figcaption>
      </figure>
    );
  }
  if (block.tag === "Figure" && (block.figure || block.image)) {
    return (
      <figure id={block.id} data-block={kind}>
        {/* SVG này do compiler tạo từ file hình và đã kiểm theo danh sách cho phép. Phần
            mô tả bằng chữ đặt ở khung ngoài; trình đọc màn hình đọc nó thay cho nét vẽ. */}
        {block.figure ? (
          <div
            data-part="art"
            role="img"
            aria-label={block.figure.alt}
            style={{ maxWidth: Math.round(block.figure.width * FIGURE_SCALE) }}
            dangerouslySetInnerHTML={{ __html: block.figure.svg }}
          />
        ) : null}
        {block.image ? (
          <BookImage
            image={block.image}
            lessonId={block.image.lessonId}
            alt={block.image.alt}
            assetUrl={assetUrl}
          />
        ) : null}
        <figcaption data-part="caption">
          <span data-part="label">{heading(block)}</span>
          {block.children.length ? <div data-part="body">{children}</div> : null}
        </figcaption>
      </figure>
    );
  }
  // Tài liệu tham khảo: số trong ngoặc vuông đứng bên trái.
  if (block.tag === "Reference") {
    return (
      <div id={block.id} data-block={kind}>
        <span data-part="number">[{block.number}]</span>
        <div data-part="body">{children}</div>
      </div>
    );
  }
  if (block.tag === "Table") {
    return (
      <figure id={block.id} data-block={kind}>
        <figcaption data-part="head">{headParts(block, title)}</figcaption>
        <div data-part="body">{children}</div>
      </figure>
    );
  }
  return (
    <section id={block.id} data-block={kind}>
      <div data-part="head">{headParts(block, title)}</div>
      <div data-part="body">{children}</div>
      {after}
    </section>
  );
}
