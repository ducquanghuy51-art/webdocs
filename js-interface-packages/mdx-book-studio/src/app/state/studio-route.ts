import type { StudioPillarId } from "@webdocs/studio-shell";

export type RouteState =
  | { kind: "home" }
  | { kind: "templates" }
  | { kind: "catalog" }
  | { kind: "book"; book: string }
  | { kind: "lesson"; book: string; lesson: string };

export function parseHashRoute(): RouteState {
  if (typeof window === "undefined") return { kind: "home" };
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const parts = raw.split("/").filter(Boolean).map(decodeURIComponent);
  if (parts[0] === "templates") return { kind: "templates" };
  if (parts[0] === "catalog") return { kind: "catalog" };
  if (parts[0] === "books" && parts[1] && parts[2]) return { kind: "lesson", book: parts[1], lesson: parts[2] };
  if (parts[0] === "books" && parts[1]) return { kind: "book", book: parts[1] };
  return { kind: "home" };
}

export function navigateHash(hash: string) {
  if (typeof window !== "undefined") {
    window.location.hash = hash;
  }
}

export function initialPillar(): StudioPillarId {
  const r = parseHashRoute();
  if (r.kind === "templates") return "templates";
  if (r.kind === "catalog") return "components";
  return "examples";
}
