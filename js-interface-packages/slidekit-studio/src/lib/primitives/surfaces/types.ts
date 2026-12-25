export interface SpecSheetRow {
  id: string;
  code?: string;
  parameter: string;
  value: string;
  tolerance?: string;
  unit?: string;
  highlight?: boolean;
}
