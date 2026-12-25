export class SlideCompilerError extends Error {
  readonly slideIndex?: number;
  constructor(message: string, slideIndex?: number) {
    super(message);
    this.name = 'SlideCompilerError';
    this.slideIndex = slideIndex;
  }
}
