import type { FC } from 'react';
import { IconSearch } from './StudioIcons.js';

export interface StudioSearchFieldProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly label: string;
}

export const StudioSearchField: FC<StudioSearchFieldProps> = ({ value, onChange, label }) => (
  <label className="ws-search-field">
    <IconSearch />
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={label}
      aria-label={label}
    />
  </label>
);
