import { useLocalStorage } from "./useLocalStorage.js";

// Owns the list of applications and the only functions allowed to change it.
// Each one builds a NEW array, because React re-renders when it sees a new one.
export function useApplications() {
  const [applications, setApplications] = useLocalStorage(
    "applytrack.applications",
    [],
  );

  // Create
  function addApplication(values) {
    setApplications((current) => [
      { ...values, id: crypto.randomUUID() },
      ...current,
    ]);
  }

  // Update: `changes` can be a whole form or one field, e.g. { status: "interview" }
  function updateApplication(id, changes) {
    setApplications((current) =>
      current.map((application) =>
        application.id === id ? { ...application, ...changes } : application,
      ),
    );
  }

  // Delete
  function deleteApplication(id) {
    setApplications((current) =>
      current.filter((application) => application.id !== id),
    );
  }

  return {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    replaceApplications: setApplications,
  };
}
