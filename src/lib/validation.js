import { today } from "./dates.js";

// "example.com/job" becomes "https://example.com/job".
export function normalizeLink(link) {
  const trimmed = link.trim();
  if (trimmed === "" || /^[a-z][a-z\d+.-]*:/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

// Only web addresses are allowed. A "javascript:" link would run code on click.
function isWebLink(link) {
  return /^https?:\/\//i.test(link) && URL.canParse(link);
}

// Tidies what was typed, so " Google " is saved as "Google".
export function cleanApplication(values) {
  return {
    ...values,
    company: values.company.trim(),
    role: values.role.trim(),
    location: values.location.trim(),
    link: normalizeLink(values.link),
    notes: values.notes.trim(),
  };
}

// Returns one message per invalid field. An empty object means all is well.
export function validateApplication(values) {
  const errors = {};

  if (!values.company) errors.company = "Enter the company name.";
  if (!values.role) errors.role = "Enter the job title.";
  if (!values.dateApplied) {
    errors.dateApplied = "Choose the date you applied.";
  } else if (values.dateApplied > today()) {
    errors.dateApplied = "Choose today or an earlier date.";
  }
  if (values.link && !isWebLink(values.link)) {
    errors.link = "Enter a web address, such as example.com/job.";
  }

  return errors;
}
