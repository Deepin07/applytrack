import { Search } from "lucide-react";
import { SORT_OPTIONS, STATUSES, WORK_MODES } from "../../constants/applications.js";
import FilterSelect from "./FilterSelect.jsx";

// Search, filters and sorting. It holds no state of its own: it shows the
// `filters` it is given and reports each change through `onChange`.
export default function Toolbar({ filters, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-[1fr_auto_auto_auto]">
      <label className="relative col-span-2 lg:col-span-1">
        <span className="sr-only">Search applications</span>
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
        />
        <input
          type="search"
          placeholder="Search applications"
          value={filters.search}
          onChange={(event) => onChange("search", event.target.value)}
          className="h-11 w-full rounded-full border border-line bg-paper/80 pr-4 pl-11 text-base placeholder:text-ink/80 sm:text-sm"
        />
      </label>
      <FilterSelect
        label="Status"
        value={filters.status}
        onChange={(value) => onChange("status", value)}
        options={[{ id: "all", label: "All statuses" }, ...STATUSES]}
      />
      <FilterSelect
        label="Work mode"
        value={filters.workMode}
        onChange={(value) => onChange("workMode", value)}
        options={[{ id: "all", label: "All modes" }, ...WORK_MODES]}
      />
      <div className="col-span-2 grid lg:col-span-1">
        <FilterSelect
          label="Sort by"
          value={filters.sort}
          onChange={(value) => onChange("sort", value)}
          options={SORT_OPTIONS}
        />
      </div>
    </div>
  );
}
