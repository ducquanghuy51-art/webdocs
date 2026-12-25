export {
  compileMdxDeck,
  compileSlideMdxDeck,
  parseMdxFrontmatter,
  parseSlideMdxFrontmatter,
  renderCompiledMdxSlides,
  type CompiledMdxDeck,
  type CompiledMdxSlide,
  type MdxDeckFrontmatter,
  type MdxSlideCompileError,
} from './parser/compileMdxDeck';
export {
  splitMdxSlides,
  splitSlideMdxSlides,
  type SplitMdxSlidesOptions,
} from './parser/splitMdxSlides';
export {
  slideMdxComponents,
  useMDXComponents,
  useSlideMDXComponents,
  type MdxComponentMap,
} from './assets/mdx-components';
export {
  SlideCompilerError,
} from './cli/SlideCompilerError';
