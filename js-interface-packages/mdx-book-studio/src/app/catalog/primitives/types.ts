export interface PrimitiveCatalogItem {
  readonly id: string;
  readonly category: string;
  /** Có mặt trong bản kiểm hình học (?audit=geometry). */
  readonly audited: boolean;
  readonly titleVi: string;
  readonly descriptionVi: string;
}
