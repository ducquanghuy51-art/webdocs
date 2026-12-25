import { computeElectronConfiguration } from "fastgeneralchemistry";
import { adaptBohrConfigToProps } from "@webdocs/domain-visuals/adapters";

export default function () {
  const mg = computeElectronConfiguration(12);
  return adaptBohrConfigToProps(mg, {
    title: "Cấu hình electron Mg (Z = 12) · Build-time",
  });
}
