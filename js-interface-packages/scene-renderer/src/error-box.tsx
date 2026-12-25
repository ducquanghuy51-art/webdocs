'use client';

import type { CSSProperties } from 'react';
import { isFastCalcError } from 'fastcalc/errors';

const FAST_ERROR_NAME_RE = /^Fast[A-Za-z0-9]*Error$/;

/**
 * Checks whether an unknown thrown value is an Error produced by any of the 12 `js-compute-packages`.
 */
export function isAnyFastError(value: unknown): value is Error {
  if (isFastCalcError(value)) {
    return true;
  }
  if (!(value instanceof Error)) {
    return false;
  }
  if (FAST_ERROR_NAME_RE.test(value.name)) {
    return true;
  }
  const code = (value as Error & { code?: unknown }).code;
  return typeof code === 'string' && (code.startsWith('FAST_') || code.startsWith('ERR_FAST_'));
}

export function formatFastErrorMessage(value: unknown): string {
  if (isAnyFastError(value)) {
    return value.message;
  }
  if (value instanceof Error) {
    return value.message;
  }
  return 'Không thể dựng kết quả tính toán từ js-compute-packages.';
}

export interface FastComputeErrorBoxProps {
  error: unknown;
  title?: string;
  dark?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Shared WCAG AA-compliant error boundary view for `js-compute-packages` failures across all studios.
 */
export function FastComputeErrorBox({
  error,
  title = 'Lỗi tính toán STEM',
  dark = false,
  className,
  style,
}: FastComputeErrorBoxProps) {
  const message = formatFastErrorMessage(error);
  const boxStyle: CSSProperties = {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 8,
    border: dark ? '1px solid rgba(244, 63, 94, 0.45)' : '1px solid #fda4af',
    backgroundColor: dark ? 'rgba(76, 5, 25, 0.45)' : '#fff1f2',
    color: dark ? '#fecdd3' : '#881337',
    padding: 16,
    boxSizing: 'border-box',
    ...style,
  };

  return (
    <div role="alert" className={className} style={boxStyle}>
      <div
        style={{
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontSize: 12,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          fontSize: 12,
          lineHeight: 1.6,
          overflowWrap: 'anywhere',
        }}
      >
        {message}
      </div>
    </div>
  );
}
