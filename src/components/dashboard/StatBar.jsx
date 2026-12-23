import { toPercent } from "../../lib/applications.js";

// A bar that fills to show `value` out of `total`, with a caption below.
export default function StatBar({ label, value, total }) {
  const percent = toPercent(value, total);

  return (
    <div>
      <div className="h-2.5 overflow-hidden rounded-full bg-paper">
        {/* The width is a live number, so it needs `style`, not a class. */}
        <div
          className="h-full rounded-full bg-ink transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2.5 flex justify-between gap-3 text-sm">
        <span>{label}</span>
        <span className="font-medium tabular-nums">
          {value} of {total} ({percent}%)
        </span>
      </p>
    </div>
  );
}
