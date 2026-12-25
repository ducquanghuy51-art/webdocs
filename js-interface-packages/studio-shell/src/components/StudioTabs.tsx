import { useId, type KeyboardEvent, type ReactNode } from 'react';

export interface StudioTab<Id extends string = string> {
  readonly id: Id;
  readonly label: string;
  readonly icon?: ReactNode;
}

export interface StudioTabsProps<Id extends string> {
  /** Tên nhóm thẻ, dành cho trình đọc màn hình. */
  readonly label: string;
  readonly tabs: readonly StudioTab<Id>[];
  readonly activeId: Id;
  readonly onSelect: (id: Id) => void;
  /** Lấy từ `useTabsId`; vùng nội dung dùng `tabPanelProps` với cùng giá trị. */
  readonly idBase: string;
  /** `line`: gạch chân, dùng ở đầu bảng. `segment`: nút liền nhau, dùng trên thanh công cụ. */
  readonly look?: 'line' | 'segment';
}

export const useTabsId = useId;

export function tabPanelProps(idBase: string, activeId: string) {
  return {
    id: `${idBase}-panel`,
    role: 'tabpanel',
    'aria-labelledby': `${idBase}-${activeId}`,
    tabIndex: 0,
  } as const;
}

/** Thẻ chuyển nội dung: mũi tên trái/phải, Home và End để đổi thẻ. */
export function StudioTabs<Id extends string>({
  label,
  tabs,
  activeId,
  onSelect,
  idBase,
  look = 'segment',
}: StudioTabsProps<Id>) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = tabs.findIndex((tab) => tab.id === activeId);
    const target = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onSelect(tabs[target].id);
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[target]?.focus();
  };

  // Mã đang chọn không có trong danh sách thì thẻ đầu vẫn phải nhận được Tab.
  const reachable = tabs.some((tab) => tab.id === activeId) ? activeId : tabs[0]?.id;

  return (
    <div className={`ws-tabs ws-tabs-${look}`} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          id={`${idBase}-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={tab.id === activeId}
          aria-controls={`${idBase}-panel`}
          tabIndex={tab.id === reachable ? 0 : -1}
          data-item-id={tab.id}
          onClick={() => onSelect(tab.id)}
          className={`ws-btn ws-tab ${tab.id === activeId ? 'ws-active' : ''}`}
        >
          {tab.icon}
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
