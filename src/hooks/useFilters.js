import { useState } from "react";
import { DEFAULT_FILTERS } from "../constants/applications.js";

// Remembers what the user is searching for, filtering by and sorting by.
export function useFilters() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // setFilter("status", "interview") changes one filter and keeps the rest.
  function setFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  // Sorting hides nothing, so clearing the filters leaves it alone.
  function clearFilters() {
    setFilters((current) => ({ ...DEFAULT_FILTERS, sort: current.sort }));
  }

  const isFiltering =
    filters.search.trim() !== "" ||
    filters.status !== "all" ||
    filters.workMode !== "all";

  return { filters, setFilter, clearFilters, isFiltering };
}
