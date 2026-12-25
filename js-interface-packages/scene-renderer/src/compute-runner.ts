import { formatFastErrorMessage } from './error-box.js';
import type { FastTableData } from './fast-table-view.js';
import type { FastComputePackageId, SceneIR } from './types.js';

export interface ComputeResultEnvelope<TMetrics = Record<string, unknown>> {
  readonly engine: FastComputePackageId;
  readonly scene?: SceneIR;
  readonly domainBlock?: {
    readonly domain: string;
    readonly component: string;
    readonly data: Record<string, unknown>;
  };
  readonly table?: FastTableData;
  readonly metrics?: TMetrics;
  readonly svg?: string;
}

export type SafeComputeResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: Error; readonly message: string };

/**
 * Executes a `js-compute-packages` calculation safely, normalizing thrown values
 * into a structured result suitable for `<FastComputeErrorBox />`.
 */
export function safeRunFastCompute<T>(fn: () => T): SafeComputeResult<T> {
  try {
    return { ok: true, data: fn() };
  } catch (err) {
    const error = err instanceof Error ? err : new Error(formatFastErrorMessage(err));
    return {
      ok: false,
      error,
      message: formatFastErrorMessage(err),
    };
  }
}
