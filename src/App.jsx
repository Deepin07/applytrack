import { useState } from "react";
import ApplicationForm from "./components/applications/ApplicationForm.jsx";
import ApplicationList from "./components/applications/ApplicationList.jsx";
import DeleteConfirmation from "./components/applications/DeleteConfirmation.jsx";
import EmptyState from "./components/applications/EmptyState.jsx";
import Toolbar from "./components/applications/Toolbar.jsx";
import Dashboard from "./components/dashboard/Dashboard.jsx";
import Background from "./components/layout/Background.jsx";
import Header from "./components/layout/Header.jsx";
import Button from "./components/ui/Button.jsx";
import Modal from "./components/ui/Modal.jsx";
import { createSampleApplications } from "./data/sampleApplications.js";
import { useApplications } from "./hooks/useApplications.js";
import { useFilters } from "./hooks/useFilters.js";
import { filterAndSort } from "./lib/applications.js";

// App owns the state and hands it down. The components below it only display
// what they receive and call a function when the user does something.
export default function App() {
  const {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    replaceApplications,
  } = useApplications();
  const { filters, setFilter, clearFilters, isFiltering } = useFilters();

  // Which dialog is open: null, { type: "add" }, { type: "edit", application }
  // or { type: "delete", application }. One value, so two can never be open.
  const [dialog, setDialog] = useState(null);
  const closeDialog = () => setDialog(null);
  const openAddDialog = () => setDialog({ type: "add" });

  const visibleApplications = filterAndSort(applications, filters);

  function handleSave(values) {
    if (dialog.type === "edit") {
      updateApplication(dialog.application.id, values);
    } else {
      addApplication(values);
    }
    closeDialog();
  }

  function handleDelete() {
    deleteApplication(dialog.application.id);
    closeDialog();
  }

  return (
    <>
      <Background />

      <div className="mx-auto max-w-5xl px-4 pt-6 pb-20 sm:px-8 sm:pt-10">
        <Header onAdd={openAddDialog} />

        <main className="mt-6 sm:mt-8">
          <Dashboard
            applications={applications}
            activeStatus={filters.status}
            onStatusChange={(status) => setFilter("status", status)}
          />

          <section aria-labelledby="list-title" className="mt-12">
            <div className="mb-4 flex min-h-11 items-center justify-between gap-4">
              <h2 id="list-title" className="text-xl font-medium tracking-tight">
                Your applications
              </h2>
              {applications.length > 0 && (
                <p role="status" className="text-sm tabular-nums">
                  Showing {visibleApplications.length} of {applications.length}
                </p>
              )}
            </div>

            {applications.length === 0 ? (
              <EmptyState
                title="No applications yet"
                message="Add the first job you applied for, or load made-up examples to look around."
              >
                <Button onClick={openAddDialog}>Add application</Button>
                <Button
                  variant="secondary"
                  onClick={() => replaceApplications(createSampleApplications())}
                >
                  Load examples
                </Button>
              </EmptyState>
            ) : (
              <div className="grid gap-4">
                <Toolbar filters={filters} onChange={setFilter} />
                {visibleApplications.length > 0 ? (
                  <ApplicationList
                    applications={visibleApplications}
                    onStatusChange={(id, status) => updateApplication(id, { status })}
                    onEdit={(application) => setDialog({ type: "edit", application })}
                    onDelete={(application) => setDialog({ type: "delete", application })}
                  />
                ) : (
                  <EmptyState
                    title="No matches"
                    message="Nothing fits this search and these filters."
                  >
                    {isFiltering && <Button onClick={clearFilters}>Clear filters</Button>}
                  </EmptyState>
                )}
              </div>
            )}
          </section>
        </main>
      </div>

      <Modal
        open={dialog?.type === "add" || dialog?.type === "edit"}
        title={dialog?.type === "edit" ? "Edit application" : "Add application"}
        onClose={closeDialog}
      >
        <ApplicationForm
          application={dialog?.application}
          onSave={handleSave}
          onCancel={closeDialog}
        />
      </Modal>

      <Modal
        open={dialog?.type === "delete"}
        title="Delete this application?"
        onClose={closeDialog}
      >
        <DeleteConfirmation
          application={dialog?.application}
          onConfirm={handleDelete}
          onCancel={closeDialog}
        />
      </Modal>
    </>
  );
}
