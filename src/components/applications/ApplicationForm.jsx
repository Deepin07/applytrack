import { useState } from "react";
import { STATUSES, WORK_MODES } from "../../constants/applications.js";
import { today } from "../../lib/dates.js";
import { cleanApplication, validateApplication } from "../../lib/validation.js";
import Button from "../ui/Button.jsx";
import Field from "../ui/Field.jsx";

function createEmptyValues() {
  return {
    company: "",
    role: "",
    location: "",
    workMode: "remote",
    status: "applied",
    dateApplied: today(),
    link: "",
    notes: "",
  };
}

function toOptions(items) {
  return items.map((item) => (
    <option key={item.id} value={item.id}>
      {item.label}
    </option>
  ));
}

// One form for both jobs. With an `application` it edits, without one it adds.
export default function ApplicationForm({ application, onSave, onCancel }) {
  const [values, setValues] = useState(application ?? createEmptyValues);
  const [errors, setErrors] = useState({});

  // One handler for every field: each input's `name` matches a key in `values`.
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault(); // Stops the browser from reloading the page.

    const cleaned = cleanApplication(values);
    const foundErrors = validateApplication(cleaned);
    const [firstInvalid] = Object.keys(foundErrors);

    if (firstInvalid) {
      setErrors(foundErrors);
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }

    onSave(cleaned);
  }

  // The props every field needs, so they are not repeated eight times.
  const fieldProps = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
  });

  return (
    // noValidate turns off the browser's own pop-ups so ours are used.
    <form noValidate onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company" autoComplete="off" {...fieldProps("company")} />
        <Field label="Job title" autoComplete="off" {...fieldProps("role")} />
        <Field label="Status" as="select" {...fieldProps("status")}>
          {toOptions(STATUSES)}
        </Field>
        <Field label="Date applied" type="date" max={today()} {...fieldProps("dateApplied")} />
        <Field label="Location (optional)" autoComplete="off" {...fieldProps("location")} />
        <Field label="Work mode" as="select" {...fieldProps("workMode")}>
          {toOptions(WORK_MODES)}
        </Field>
        <Field
          label="Job post link (optional)"
          type="url"
          className="sm:col-span-2"
          {...fieldProps("link")}
        />
        <Field
          label="Notes (optional)"
          as="textarea"
          className="sm:col-span-2"
          {...fieldProps("notes")}
        />
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {application ? "Save changes" : "Add application"}
        </Button>
      </div>
    </form>
  );
}
