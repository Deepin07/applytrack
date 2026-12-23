// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_FILTERS } from "../constants/applications.js";
import { filterAndSort, getStats, toPercent } from "./applications.js";
import { daysAgo } from "./dates.js";
import { cleanApplication, validateApplication } from "./validation.js";

const make = (values) => ({
  company: "Acme",
  role: "Developer",
  location: "",
  workMode: "remote",
  status: "applied",
  dateApplied: "2026-01-10",
  link: "",
  notes: "",
  ...values,
});

const list = [
  make({ company: "Zeta", dateApplied: "2026-01-01", status: "rejected" }),
  make({ company: "Alpha", dateApplied: "2026-03-01", workMode: "hybrid" }),
  make({ company: "Mid", dateApplied: "2026-02-01", status: "interview" }),
];
const companies = (filters) =>
  filterAndSort(list, { ...DEFAULT_FILTERS, ...filters }).map((a) => a.company);

test("sorts in every order without changing the original list", () => {
  assert.deepEqual(companies({}), ["Alpha", "Mid", "Zeta"]);
  assert.deepEqual(companies({ sort: "oldest" }), ["Zeta", "Mid", "Alpha"]);
  assert.deepEqual(companies({ sort: "company" }), ["Alpha", "Mid", "Zeta"]);
  assert.deepEqual(companies({ sort: "status" }), ["Alpha", "Mid", "Zeta"]);
  assert.equal(list[0].company, "Zeta");
});

test("search ignores case and outer spaces, and combines with filters", () => {
  assert.deepEqual(companies({ search: "  ALPHA " }), ["Alpha"]);
  assert.deepEqual(companies({ status: "interview" }), ["Mid"]);
  assert.deepEqual(companies({ workMode: "hybrid" }), ["Alpha"]);
  assert.deepEqual(companies({ search: "alpha", status: "rejected" }), []);
});

test("counts statuses, replies and the last seven days", () => {
  const stats = getStats([
    make({ dateApplied: daysAgo(0) }),
    make({ dateApplied: daysAgo(6), status: "selected" }),
    make({ dateApplied: daysAgo(7), status: "rejected" }),
  ]);
  assert.equal(stats.total, 3);
  assert.equal(stats.heardBack, 2);
  assert.equal(stats.lastSevenDays, 2);
  assert.equal(stats.byStatus.interview, 0);
});

test("percent of an empty list is zero, not NaN", () => {
  assert.equal(toPercent(0, 0), 0);
  assert.equal(toPercent(1, 3), 33);
});

test("validation reports missing fields, future dates and unsafe links", () => {
  const check = (values) =>
    Object.keys(validateApplication(cleanApplication(make(values))));
  assert.deepEqual(check({}), []);
  assert.deepEqual(check({ company: "   ", role: "" }), ["company", "role"]);
  assert.deepEqual(check({ dateApplied: daysAgo(-1) }), ["dateApplied"]);
  assert.deepEqual(check({ link: "javascript:alert(1)" }), ["link"]);
  assert.deepEqual(check({ link: "example.com/job" }), []);
});
