import Button from "../ui/Button.jsx";

export default function DeleteConfirmation({ application, onConfirm, onCancel }) {
  return (
    <>
      <p className="wrap-anywhere">
        {application.role} at {application.company} will be removed for good.
      </p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          Keep it
        </Button>
        <Button onClick={onConfirm}>Delete</Button>
      </div>
    </>
  );
}
