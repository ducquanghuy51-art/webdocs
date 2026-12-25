export function formatElectronConfigLatex(raw: string): string {
  return raw.replace(/(\d)([spdf])(\d+)/gi, (_m, n, orb, exp) => `${n}\\mathrm{${orb.toLowerCase()}}^{${exp}}`);
}
