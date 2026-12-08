import { useEffect, useState } from "react";
import Field from "./Field.jsx";
import { COURSES, YEARS, emptyForm, validate } from "../utils/validate.js";

export default function StudentForm({ students, editing, onSave, onCancel }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // When "Edit" is clicked, load that student into the form.
  useEffect(() => {
    if (editing) {
      const { id, createdAt, ...rest } = editing;
      setValues({ ...emptyForm, ...rest });
    } else {
      setValues(emptyForm);
    }
    setErrors({});
    setTouched({});
  }, [editing]);

  const runValidation = (next) => validate(next, students, editing?.id);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(runValidation(next));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(runValidation(values));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = runValidation(values);
    setErrors(found);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    if (Object.keys(found).length) return;
    onSave({
      ...values,
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      address: values.address.trim(),
    });
    if (!editing) {
      setValues(emptyForm);
      setTouched({});
    }
  };

  const show = (f) => (touched[f] ? errors[f] : undefined);
  const today = new Date().toISOString().split("T")[0];

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      <h2>{editing ? "Edit student" : "Register a student"}</h2>
      <p className="hint">
        {editing ? `Updating ${editing.name}.` : "All fields except address are required."}
      </p>

      <Field label="Full name" error={show("name")} htmlFor="name">
        <input id="name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} placeholder="Aarav Kumar" autoComplete="off" />
      </Field>

      <Field label="Email" error={show("email")} htmlFor="email">
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="aarav@example.com" />
      </Field>

      <div className="row">
        <Field label="Phone" error={show("phone")} htmlFor="phone">
          <input id="phone" name="phone" inputMode="numeric" maxLength={10} value={values.phone} onChange={handleChange} onBlur={handleBlur} placeholder="9876543210" />
        </Field>
        <Field label="Date of birth" error={show("dob")} htmlFor="dob">
          <input id="dob" name="dob" type="date" max={today} value={values.dob} onChange={handleChange} onBlur={handleBlur} />
        </Field>
      </div>

      <Field label="Course" error={show("course")} htmlFor="course">
        <select id="course" name="course" value={values.course} onChange={handleChange} onBlur={handleBlur}>
          <option value="">Select a course</option>
          {COURSES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>

      <Field label="Year" error={show("year")} htmlFor="year">
        <select id="year" name="year" value={values.year} onChange={handleChange} onBlur={handleBlur}>
          <option value="">Select a year</option>
          {YEARS.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </Field>

      <Field label="Address (optional)" error={show("address")} htmlFor="address">
        <textarea id="address" name="address" rows={2} value={values.address} onChange={handleChange} onBlur={handleBlur} />
      </Field>

      <div className="actions">
        <button type="submit" className="btn primary">
          {editing ? "Save changes" : "Register student"}
        </button>
        {editing && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
