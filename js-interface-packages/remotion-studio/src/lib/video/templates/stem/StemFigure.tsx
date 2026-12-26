import React, {useLayoutEffect, useRef, useState} from 'react';
import {useRemeasureOnFonts} from '../../../layouts/shell/useRemeasureOnFonts';
import {isSquarish, type StemPartsProps} from './stemParts';

/**
 * Hình chuyên ngành vẽ chữ theo cỡ của tài liệu; trên video hình được dựng ở khung nhỏ rồi phóng
 * đều để chữ trong hình đạt cỡ nhãn của cảnh.
 */
export type StemFigureProps = StemPartsProps & {
  /** Chiều cao mong muốn theo pixel của cảnh. */
  height: number;
  /** Phóng thêm cho hình thưa hoặc nhiều chỉ số nhỏ. */
  magnify?: number;
  /** Khung nhỏ nhất (theo cỡ tài liệu) để hình còn vẽ đúng. */
  minSize?: readonly [number, number];
  /** Phóng ít nhất chừng này. Tăng khi cảnh còn bị thu cả khối mà hình có chỉ số nhỏ. */
  minZoom?: number;
  children: (width: number, height: number) => React.ReactNode;
};

export const StemFigure: React.FC<StemFigureProps> = ({scene, height, magnify = 1, minSize = [0, 0], minZoom = 1.3, children}) => {
  const host = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  // Khung dọc có vùng an toàn lớn nên chiều cao còn lại cho hình ít hơn khung cho thấy.
  const isTall = scene.stage.width / scene.stage.height <= 0.7;
  const target = height * (isSquarish(scene) ? 0.66 : isTall ? 0.65 : 1);
  const [size, setSize] = useState({width: scene.stage.width / 2, height: target});
  const desired = Math.max(1, (scene.type.label / scene.theme.textSizes.figureLabel) * 1.05) * magnify;
  // Khung hẹp thì phóng ít lại, nhưng không để chữ trong hình xuống dưới sàn đọc được.
  const zoom = Math.max(
    minZoom,
    Math.min(desired, size.width / (minSize[0] || 1), target / (minSize[1] || 1)),
  );
  useRemeasureOnFonts();
  useLayoutEffect(() => {
    if (!host.current || !inner.current) return;
    const width = host.current.clientWidth || size.width;
    const natural = (inner.current.offsetHeight || target / zoom) * zoom;
    if (Math.abs(width - size.width) > 1 || Math.abs(natural - size.height) > 1) {
      setSize({width, height: natural});
    }
  });
  return (
    <div ref={host} data-part="stem-figure" style={{width: '100%', minWidth: 0, height: size.height}}>
      <div
        ref={inner}
        style={{
          width: size.width / zoom,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${zoom})`,
          transformOrigin: '0 0',
        }}
      >
        {children(Math.floor(size.width / zoom), Math.floor(Math.max(minSize[1], target / zoom)))}
      </div>
    </div>
  );
};
