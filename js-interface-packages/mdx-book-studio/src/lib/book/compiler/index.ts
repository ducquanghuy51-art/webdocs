// Lối vào "mdx-books/compiler". Chỉ chạy trên Node.
export { CompileError, BookCompileError } from "./cli/index.ts";
export {
  compileBook,
  type CompiledBook,
  libraryVersion,
  readLibrary,
  type BookProblem,
  type LibraryCache,
  type LibraryEntry,
  parseLesson,
  type ParsedLesson,
  numberBook,
  type LessonSource,
  type ChapterSource,
} from "./parser/index.ts";
export {
  runFastDomainFigure,
  runFastFigure,
  runFigure,
  type FastDomainAdapterId,
  type FastDomainFigureRequest,
  type FastFigureRequest,
} from "../../compute/runtime/run-figure.ts";
