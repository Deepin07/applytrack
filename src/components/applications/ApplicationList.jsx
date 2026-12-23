import ApplicationCard from "./ApplicationCard.jsx";

export default function ApplicationList({
  applications,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  return (
    <ul className="grid gap-3">
      {applications.map((application) => (
        <ApplicationCard
          // The key lets React match each card to its application when the
          // order changes. An id is stable; an array index is not.
          key={application.id}
          application={application}
          onStatusChange={(status) => onStatusChange(application.id, status)}
          onEdit={() => onEdit(application)}
          onDelete={() => onDelete(application)}
        />
      ))}
    </ul>
  );
}
