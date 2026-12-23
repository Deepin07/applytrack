import { useId } from "react";

const CONTROL_CLASS =
  "w-full rounded-xl border bg-paper px-3.5 text-base sm:text-sm";

// A label, an input and its error message, connected for screen readers.
// `as` picks the element: "input" (default), "select" or "textarea".
export default function Field({
  label,
  as: Control = "input",
  error,
  className = "",
  ...props
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const size = Control === "textarea" ? "min-h-24 py-2.5" : "h-11";

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <Control
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${CONTROL_CLASS} ${size} ${error ? "border-2 border-ink" : "border-line"}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 rounded-lg bg-rejected/50 px-2.5 py-1 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
