import React from 'react';
import {VideoRichMathText} from './VideoRichMathText';

/** Chuỗi thì dựng được `$công thức$` và nhận phông, cỡ, màu của phần tử chứa; phần tử khác giữ nguyên. */
export function richNode(node: React.ReactNode, align: 'left' | 'center' | 'right' = 'left'): React.ReactNode {
  return typeof node === 'string' ? (
    <VideoRichMathText
      content={node.normalize('NFC')}
      align={align}
      animation="none"
      style={{fontFamily: 'inherit', fontSize: 'inherit', fontWeight: 'inherit', color: 'inherit', lineHeight: 'inherit'}}
    />
  ) : (
    node
  );
}
