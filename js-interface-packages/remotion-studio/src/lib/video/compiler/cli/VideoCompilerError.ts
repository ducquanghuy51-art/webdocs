export type VideoCompilerErrorCode =
  | 'INVALID_DOCUMENT'
  | 'INVALID_FPS'
  | 'INVALID_SCENE'
  | 'MISSING_ASSET';

export interface VideoCompilerErrorOptions {
  file?: string;
  line?: number;
  column?: number;
  code?: VideoCompilerErrorCode;
}

/**
 * Structured compiler error for Remotion video script parsing & asset resolution.
 */
export class VideoCompilerError extends Error {
  readonly file: string;
  readonly line: number;
  readonly column: number;
  readonly code: VideoCompilerErrorCode;

  constructor(message: string, options: VideoCompilerErrorOptions = {}) {
    const file = options.file ?? '<video-script>';
    const line = options.line ?? 1;
    const column = options.column ?? 1;
    super(`${file}:${line}:${column}: ${message}`);
    this.name = 'VideoCompilerError';
    this.file = file;
    this.line = line;
    this.column = column;
    this.code = options.code ?? 'INVALID_DOCUMENT';
  }

  format(): string {
    return `${this.file}:${this.line}:${this.column}: [${this.code}] ${this.message}`;
  }
}
