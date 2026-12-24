import { ChevronDown, Layers } from 'lucide-react';
import { countLibraryItems } from '../../data/libraries';
import type { JsLibrary } from '../../types/atlas';

interface LibrarySwitcherProps {
  libraries: JsLibrary[];
  activeLibrary: JsLibrary;
  onSelectLibrary: (libraryId: string) => void;
}

const GROUPS: Array<{ label: string; ids: string[] }> = [
  { label: 'Toán học (4)', ids: ['fastgeo', 'fastcalc', 'fastgraph', 'faststats'] },
  { label: 'Vật lý (4)', ids: ['fastmechanicdynamics', 'fastthermodynamics', 'fastelectromagnetics', 'fastnuclearquantum'] },
  { label: 'Hóa học (4)', ids: ['fastgeneralchemistry', 'fastinorganicchemistry', 'fastorganicchemistry', 'fastappliedchemistry'] },
];

export function LibrarySwitcher({ libraries, activeLibrary, onSelectLibrary }: LibrarySwitcherProps) {
  return (
    <div>
      <label
        htmlFor="jsatlas-library-picker"
        className="block px-1 pb-1.5 text-[11px] font-medium text-neutral-400 dark:text-neutral-500"
      >
        Thư viện đang mở
      </label>
      <div className="relative">
        <Layers
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-600 dark:text-blue-400 pointer-events-none"
          aria-hidden="true"
        />
        <select
          id="jsatlas-library-picker"
          value={activeLibrary.id}
          onChange={(event) => onSelectLibrary(event.target.value)}
          className="atlas-control atlas-focus-ring w-full appearance-none pl-8 pr-8 py-2 rounded-lg border text-xs font-semibold"
        >
          {GROUPS.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.ids.map((id) => {
                const library = libraries.find((entry) => entry.id === id);
                if (!library) return null;
                const itemCount = library.stats
                  ? `${library.stats.computeCount} hàm tính`
                  : `${countLibraryItems(library)} API`;
                return (
                  <option key={library.id} value={library.id}>
                    {`${library.name} · v${library.version} · ${itemCount}`}
                  </option>
                );
              })}
            </optgroup>
          ))}
        </select>
        <ChevronDown
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400 pointer-events-none"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
