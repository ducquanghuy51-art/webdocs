import { currentVersion } from "../../../lib/books";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ version: currentVersion() }, { headers: { "Cache-Control": "no-store" } });
}
