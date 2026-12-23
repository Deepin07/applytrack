// Fixed choices used across the app. Keeping them in one place means a new
// status or sort order is added here, not hunted down in several components.

// The colour classes are written out in full because Tailwind scans the source
// for complete class names. Something like `bg-${id}` would not be found.
export const STATUSES = [
  { id: "applied", label: "Applied", colorClass: "bg-applied" },
  { id: "interview", label: "Interview", colorClass: "bg-interview" },
  { id: "selected", label: "Selected", colorClass: "bg-selected" },
  { id: "rejected", label: "Rejected", colorClass: "bg-rejected" },
];

export const WORK_MODES = [
  { id: "remote", label: "Remote" },
  { id: "hybrid", label: "Hybrid" },
  { id: "onsite", label: "On-site" },
];

export const SORT_OPTIONS = [
  { id: "newest", label: "Newest first" },
  { id: "oldest", label: "Oldest first" },
  { id: "company", label: "Company A to Z" },
  { id: "status", label: "Status" },
];

// "all" means "do not filter by this".
export const DEFAULT_FILTERS = {
  search: "",
  status: "all",
  workMode: "all",
  sort: "newest",
};
