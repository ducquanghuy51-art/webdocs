import type { FC } from 'react';
import type { StudioSyncSummaryCardProps } from '../types.js';

export const StudioSyncSummaryCard: FC<StudioSyncSummaryCardProps> = ({
  studioLabel,
  syncedGroups,
  nativeGroups,
  infraGroups = [],
  onSelectSynced,
  onSelectNative,
}) => {
  return (
    <section
      className="ws-sync-summary"
      aria-label={`Phân loại Đồng bộ vs Đặc thù — ${studioLabel}`}
    >
      <div className="ws-sync-col ws-sync-col--synced">
        <div className="ws-sync-col-head">
          <span className="ws-tier-badge ws-tier-badge--synced">Đồng bộ 100% · 3 Studio</span>
          {onSelectSynced ? (
            <button type="button" onClick={onSelectSynced} className="ws-btn ws-btn-outline">
              Mở danh mục →
            </button>
          ) : null}
        </div>
        <div className="ws-sync-list">
          {syncedGroups.map((g) => (
            <div key={g.label} className="ws-sync-row">
              <div>
                <div className="ws-sync-row-label">{g.label}</div>
                {g.detail ? <div className="ws-sync-row-detail">{g.detail}</div> : null}
              </div>
              <span className="ws-mono ws-sync-row-count">{g.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ws-sync-col ws-sync-col--native">
        <div className="ws-sync-col-head">
          <span className="ws-tier-badge ws-tier-badge--native">Đặc thù {studioLabel}</span>
          {onSelectNative ? (
            <button type="button" onClick={onSelectNative} className="ws-btn ws-btn-outline">
              Mở danh mục →
            </button>
          ) : null}
        </div>
        <div className="ws-sync-list">
          {nativeGroups.map((g) => (
            <div key={g.label} className="ws-sync-row">
              <div>
                <div className="ws-sync-row-label">{g.label}</div>
                {g.detail ? <div className="ws-sync-row-detail">{g.detail}</div> : null}
              </div>
              <span className="ws-mono ws-sync-row-count">{g.count}</span>
            </div>
          ))}
          {infraGroups.length > 0 ? (
            <div className="ws-sync-infra-block">
              <span className="ws-tier-badge ws-tier-badge--infra">Hạ tầng Lõi / Dev</span>
              {infraGroups.map((ig) => (
                <div key={ig.label} className="ws-sync-row">
                  <span className="ws-sync-row-label">{ig.label}</span>
                  <span className="ws-mono ws-sync-row-count">{ig.count}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
