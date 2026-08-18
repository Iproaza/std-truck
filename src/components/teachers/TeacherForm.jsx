import React, { useState } from "react";
import Input from "../ui/Input.jsx";
import Select from "../ui/Select.jsx";
import Button from "../ui/Button.jsx";
import { useData } from "../../context/DataContext.jsx";

export default function TeacherForm({ initial, onSubmit, onCancel, submitLabel = "Save Teacher" }) {
  const { subjects, classes } = useData();
  const [form, setForm] = useState(
    initial || { teacherId: "", name: "", email: "", phone: "", subjectId: subjects[0]?.id || "", classIds: [], status: "Active" }
  );
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const toggleClass = (id) => {
    setForm((f) => ({ ...f, classIds: f.classIds.includes(id) ? f.classIds.filter((c) => c !== id) : [...f.classIds, id] }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    if (!form.subjectId) e.subjectId = "Every teacher must have exactly one subject.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Full Name" value={form.name} onChange={(e) => set("name", e.target.value)} error={errors.name} placeholder="Ahmed Hassan" />
      <div className="grid grid-cols-2 gap-4">
        <Input label="Email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} error={errors.email} placeholder="teacher@example.com" />
        <Input label="Phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} error={errors.phone} placeholder="+252 61 200 1001" />
      </div>

      <Select label="Assigned Subject (exactly one)" value={form.subjectId} onChange={(e) => set("subjectId", e.target.value)} error={errors.subjectId}>
        {subjects.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </Select>

      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">Assigned Classes (any number)</p>
        <div className="flex flex-wrap gap-2">
          {classes.map((c) => (
            <button
              type="button"
              key={c.id}
              onClick={() => toggleClass(c.id)}
              aria-pressed={form.classIds.includes(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                form.classIds.includes(c.id)
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <Select label="Status" value={form.status} onChange={(e) => set("status", e.target.value)}>
        <option>Active</option>
        <option>Inactive</option>
      </Select>

      <div className="flex justify-end gap-3 mt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
