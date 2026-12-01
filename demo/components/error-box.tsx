import type { BookProblem } from "../../src/compiler/read-library";

export function ErrorBox({ problem }: { problem: BookProblem }) {
  const position = problem.line === undefined ? "" : `:${problem.line}:${problem.column ?? 1}`;
  return (
    <div data-part="error" role="alert">
      <strong>Sách có lỗi</strong>
      <p>
        <code>
          {problem.file}
          {position}
        </code>
      </p>
      {problem.line === undefined ? null : (
        <p>
          Dòng {problem.line}, cột {problem.column ?? 1}
        </p>
      )}
      <p>{problem.message}</p>
    </div>
  );
}
