import { STATUSES } from "../../constants/applications.js";

// The coloured pill on each application. Changing it saves straight away.
export default function StatusSelect({ status, company, onChange }) {
  const current = STATUSES.find((option) => option.id === status);

  return (
    <select
      aria-label={`Status for ${company}`}
      value={status}
      onChange={(event) => onChange(event.target.value)}
      className={`h-11 rounded-full pr-9 pl-4 text-sm font-medium ${current.colorClass}`}
    >
      {STATUSES.map((option) => (
        <option key={option.id} value={option.id} className="bg-paper">
          {option.label}
        </option>
      ))}
    </select>
  );
}
