import { daysAgo } from "../lib/dates.js";

// Example data for trying the app out. The companies are made up.
// It is a function so the dates are always recent.
export function createSampleApplications() {
  const samples = [
    ["Northwind Labs", "Frontend Developer", "Pune", "hybrid", "interview", 2, "Second round covers React state and hooks."],
    ["Bluepeak", "React Developer", "", "remote", "applied", 1, ""],
    ["Mosaic Health", "Junior Web Developer", "Mumbai", "onsite", "applied", 4, "Applied through the careers page."],
    ["Lantern Studio", "UI Engineer", "Bengaluru", "hybrid", "selected", 24, "Offer received. Reply by Friday."],
    ["Copperline", "JavaScript Developer", "", "remote", "rejected", 18, "They wanted more backend experience."],
    ["Fernway", "Frontend Intern", "Hyderabad", "onsite", "interview", 9, ""],
    ["Orbit Freight", "Software Engineer", "Chennai", "onsite", "rejected", 31, ""],
    ["Papertrail", "Web Developer", "", "remote", "applied", 12, "Follow up next week."],
  ];

  return samples.map(
    ([company, role, location, workMode, status, days, notes]) => ({
      id: crypto.randomUUID(),
      company,
      role,
      location,
      workMode,
      status,
      dateApplied: daysAgo(days),
      link: "",
      notes,
    }),
  );
}
