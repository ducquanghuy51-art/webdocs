import type { FC } from 'react';
import type { StudioSyncSummaryCardProps, StudioSyncSummaryGroup } from '../types.js';

interface ColumnProps {
  readonly title: string;
  readonly groups: readonly StudioSyncSummaryGroup[];
  readonly onOpen?: () => void;
}

const Column: FC<ColumnProps> = ({ title, groups, onOpen }) => (
  <div className="ws-sync-col">
    <div className="ws-sync-head">
      <h2>{title}</h2>
      {onOpen ? (
        <button type="button" onClick={onOpen} className="ws-btn ws-link">
          Mở danh mục
        </button>
      ) : null}
    </div>
    <dl>
      {groups.map((group) => (
        <div key={group.label} className="ws-sync-row">
          <dt>
            {group.label}
            {group.detail ? <span>{group.detail}</span> : null}
          </dt>
          <dd>{group.count}</dd>
        </div>
      ))}
    </dl>
  </div>
);

/** Thay bằng `StudioOverview`; xóa khi ba app thôi dùng. */
export const StudioSyncSummaryCard: FC<StudioSyncSummaryCardProps> = ({
  studioLabel,
  syncedGroups,
  nativeGroups,
  infraGroups = [],
  onSelectSynced,
  onSelectNative,
}) => (
  <section className="ws-sync-summary" aria-label="Phạm vi thành phần">
    <Column title="Dùng chung ở ba studio" groups={syncedGroups} onOpen={onSelectSynced} />
    <Column title={`Riêng của ${studioLabel}`} groups={nativeGroups} onOpen={onSelectNative} />
    {infraGroups.length > 0 ? <Column title="Nội bộ" groups={infraGroups} /> : null}
  </section>
);
