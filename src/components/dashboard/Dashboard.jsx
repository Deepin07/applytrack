import { STATUSES } from "../../constants/applications.js";
import { getStats } from "../../lib/applications.js";
import StatBar from "./StatBar.jsx";
import StatusTab from "./StatusTab.jsx";

export default function Dashboard({ applications, activeStatus, onStatusChange }) {
  // Worked out from the list on every render, so it can never be out of date.
  const stats = getStats(applications);

  return (
    <section aria-label="Statistics">
      <div className="grid h-22 grid-cols-4 items-end gap-1 sm:gap-1.5">
        {STATUSES.map((status) => {
          const isActive = activeStatus === status.id;
          return (
            <StatusTab
              key={status.id}
              status={status}
              count={stats.byStatus[status.id]}
              isActive={isActive}
              // Clicking the active tab again goes back to showing everything.
              onClick={() => onStatusChange(isActive ? "all" : status.id)}
            />
          );
        })}
      </div>

      <div className="folder-panel -mt-px rounded-b-3xl px-5 pt-8 pb-7 sm:px-8 sm:pt-10">
        <p className="text-lg">Total applications</p>
        <p className="text-8xl leading-none font-medium tracking-tighter tabular-nums sm:text-9xl">
          {stats.total}
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-4">
          <StatBar label="Heard back" value={stats.heardBack} total={stats.total} />
          <StatBar label="Selected" value={stats.byStatus.selected} total={stats.total} />
          <StatBar label="Last 7 days" value={stats.lastSevenDays} total={stats.total} />
        </div>
      </div>
    </section>
  );
}
