export const formatHumanLabel = (raw: string) =>
  raw.replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim();
