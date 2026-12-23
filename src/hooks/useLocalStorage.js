import { useEffect, useState } from "react";

// Works like useState, but the value is still there after a page refresh.
export function useLocalStorage(key, initialValue) {
  // Passing a function to useState means storage is read only on first render.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initialValue : JSON.parse(saved);
    } catch {
      // Storage is blocked, or holds text that is not valid JSON.
      return initialValue;
    }
  });

  // Runs after any render in which the value changed.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Could not save to localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
}
