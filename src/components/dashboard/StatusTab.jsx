// One folder tab: shows a status and its count, and filters the list on click.
export default function StatusTab({ status, count, isActive, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`flex flex-col items-center justify-center rounded-t-3xl px-1 transition-[height] duration-200 sm:flex-row sm:gap-2.5 sm:rounded-t-[2rem] ${status.colorClass} ${isActive ? "h-22" : "h-18 hover:h-20"}`}
    >
      <span
        className={`text-xs sm:text-base ${isActive ? "font-semibold underline decoration-2 underline-offset-4" : ""}`}
      >
        {status.label}
      </span>
      <span className="text-lg font-semibold tabular-nums">{count}</span>
    </button>
  );
}
