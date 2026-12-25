export interface SpecSheetRow {
  id: string;
  /** Mã ngắn in trước tên thông số. */
  badge?: string;
  title: string;
  value: string;
  tolerance?: string;
  unit?: string;
  emphasis?: boolean;
}
