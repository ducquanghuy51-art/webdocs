import type { FC } from 'react';
import { navEntry, type NavId } from '../catalog.js';
import { STUDIO_NAMES, TEMPLATE_CATALOG } from '../generated/catalog.js';
import type { StudioId } from '../types.js';
import { NAV_ICONS } from './StudioIcons.js';

const SECTIONS = {
  examples: 'Bài hoàn chỉnh dựng từ các mẫu và hình bên dưới. Mở xem, rồi lấy mã làm điểm bắt đầu.',
  domains: 'Đồ thị, mạch điện, phân tử, mã lệnh… vẽ từ dữ liệu của bạn.',
  primitives: 'Công thức, sơ đồ, hộp ghi chú và vật chứa để tự ghép khung.',
  layouts: 'Các cách chia chỗ trên khung. Bố cục không chứa nội dung hay màu.',
  compute: 'Hiển thị thẳng kết quả của các gói tính toán.',
} as const satisfies Partial<Record<NavId, string>>;
export type StudioOverviewSectionId = keyof typeof SECTIONS;

export interface StudioOverviewProps {
  readonly studio: StudioId;
  /** Số mục đếm từ danh mục thật của studio. */
  readonly counts: Readonly<Record<StudioOverviewSectionId, number>>;
  /** Mã các template studio đang có. */
  readonly templateIds: readonly string[];
  readonly onOpenSection: (id: StudioOverviewSectionId) => void;
  readonly onOpenTemplate: (id: string) => void;
}

/** Trang Tổng quan: mạch một bài học theo 5 nhóm mẫu, rồi tới thư viện để tự ghép. */
export const StudioOverview: FC<StudioOverviewProps> = ({ studio, counts, templateIds, onOpenSection, onOpenTemplate }) => {
  const available = new Set(templateIds);
  return (
    <div className="ws-overview" data-studio-overview={studio}>
      <div className="ws-page-head">
        <h1>
          Bài giảng từ mẫu có sẵn, xuất thành <span data-ws-varies="studio">{STUDIO_NAMES[studio].outputVi.toLowerCase()}</span>
        </h1>
        <p>Chọn một mẫu theo mạch bài học, thay nội dung của bạn, rồi xuất.</p>
      </div>

      <section aria-labelledby="ws-overview-templates">
        <h2 id="ws-overview-templates">
          {navEntry('templates').labelVi} <span className="ws-count">{available.size}</span>
        </h2>
        <ol className="ws-flow">
          {TEMPLATE_CATALOG.map((group) => {
            const templates = group.templates.filter((entry) => available.has(entry.id));
            return (
              <li key={group.id} data-item-id={group.id} data-item-group="templates" data-count={templates.length}>
                <h3>{group.labelVi}</h3>
                <ul>
                  {templates.map((entry) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => onOpenTemplate(entry.id)}
                        title={entry.technicalName}
                        data-item-id={entry.id}
                        data-item-group={group.id}
                        className="ws-btn ws-flow-item"
                      >
                        {entry.labelVi}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="ws-overview-library">
        <h2 id="ws-overview-library">Thư viện</h2>
        <ul className="ws-library">
          {(Object.keys(SECTIONS) as StudioOverviewSectionId[]).map((id) => {
            const Icon = NAV_ICONS[id];
            return (
              <li key={id} data-item-id={id} data-item-group="library" data-count={counts[id]}>
                <Icon size={20} />
                <button type="button" onClick={() => onOpenSection(id)} className="ws-btn ws-card-open">
                  {navEntry(id).labelVi}
                </button>
                <span className="ws-card-desc">{SECTIONS[id]}</span>
                <span className="ws-count">{counts[id]}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
