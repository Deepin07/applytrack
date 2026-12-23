// Plain functions with no React in them: data in, data out.
// They never change the array they are given.
import { STATUSES } from "../constants/applications.js";
import { daysAgo } from "./dates.js";

export function getStats(applications) {
  const total = applications.length;

  const byStatus = {};
  for (const status of STATUSES) {
    byStatus[status.id] = applications.filter(
      (application) => application.status === status.id,
    ).length;
  }

  return {
    total,
    byStatus,
    // Anything that has moved past "applied" means the company answered.
    heardBack: total - byStatus.applied,
    // Today plus the six days before it.
    lastSevenDays: applications.filter(
      (application) => application.dateApplied >= daysAgo(6),
    ).length,
  };
}

export function toPercent(part, total) {
  return total === 0 ? 0 : Math.round((part / total) * 100);
}

const statusOrder = STATUSES.map((status) => status.id);

// Each function compares two applications. Negative puts a first,
// positive puts b first, zero keeps their current order.
const comparers = {
  newest: (a, b) => b.dateApplied.localeCompare(a.dateApplied),
  oldest: (a, b) => a.dateApplied.localeCompare(b.dateApplied),
  company: (a, b) => a.company.localeCompare(b.company),
  status: (a, b) =>
    statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status),
};

export function filterAndSort(applications, { search, status, workMode, sort }) {
  const query = search.trim().toLowerCase();

  return applications
    .filter((application) => {
      const matchesStatus = status === "all" || application.status === status;
      const matchesMode =
        workMode === "all" || application.workMode === workMode;
      const matchesSearch = [
        application.company,
        application.role,
        application.location,
        application.notes,
      ].some((text) => text.toLowerCase().includes(query));

      return matchesStatus && matchesMode && matchesSearch;
    })
    .sort(comparers[sort]);
}
