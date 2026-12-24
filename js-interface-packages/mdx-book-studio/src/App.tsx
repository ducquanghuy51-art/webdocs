import { BookStudioApp } from "./app/BookStudioApp";
import { BookGeometryAuditHarness } from "./app/audit/BookGeometryAuditHarness";

export default function App() {
  if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("audit") === "geometry") {
    return <BookGeometryAuditHarness />;
  }
  return <BookStudioApp />;
}
