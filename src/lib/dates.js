// Dates are stored as "YYYY-MM-DD" text. That is what <input type="date">
// uses, it survives JSON, and it sorts correctly as plain text.

export function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function daysAgo(days, from = new Date()) {
  return toDateString(
    new Date(from.getFullYear(), from.getMonth(), from.getDate() - days),
  );
}

export function today() {
  return daysAgo(0);
}

// new Date("2026-01-05") is read as UTC and can show the previous day in some
// time zones, so the parts are passed separately to get a local date.
export function formatDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
