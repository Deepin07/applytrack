import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import { WORK_MODES } from "../../constants/applications.js";
import { formatDate } from "../../lib/dates.js";
import IconButton from "../ui/IconButton.jsx";
import StatusSelect from "./StatusSelect.jsx";

export default function ApplicationCard({
  application,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const { company, role, location, workMode, status, dateApplied, link, notes } =
    application;
  const mode = WORK_MODES.find((option) => option.id === workMode).label;

  return (
    <li className="flex flex-col gap-4 rounded-3xl border border-paper bg-paper/70 p-5 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1 wrap-anywhere">
        <h3 className="text-lg font-medium tracking-tight">{role}</h3>
        <p>{company}</p>
        <p className="mt-1 text-sm">
          {location ? `${location}, ${mode.toLowerCase()}` : mode}
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="ml-3 inline-flex items-center gap-1 underline underline-offset-4"
            >
              Job post
              <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </p>
        {notes && (
          <p className="mt-2 max-w-prose text-sm whitespace-pre-line text-ink/85">
            {notes}
          </p>
        )}
      </div>

      <p className="text-sm tabular-nums sm:w-28 sm:text-right">
        <span className="sm:sr-only">Applied </span>
        {formatDate(dateApplied)}
      </p>

      <div className="flex items-center gap-1">
        <StatusSelect status={status} company={company} onChange={onStatusChange} />
        <span className="ml-auto flex sm:ml-2">
          <IconButton label={`Edit ${company}`} icon={Pencil} onClick={onEdit} />
          <IconButton label={`Delete ${company}`} icon={Trash2} onClick={onDelete} />
        </span>
      </div>
    </li>
  );
}
