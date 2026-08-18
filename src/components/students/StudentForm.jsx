import React, { useState } from "react";
import Input from "../ui/Input.jsx";
import Select from "../ui/Select.jsx";
import Button from "../ui/Button.jsx";
import { useData } from "../../context/DataContext.jsx";

export default function StudentForm({ initial, onSubmit, onCancel, submitLabel = "Save Student" }) {
  const { classes } = useData();
  const [form, setForm] = useState(
    initial || { studentId: "", name: "", gender: "Male", classId: classes[0]?.id || "", phone: "", guardian: "", status: "Active" }
  );
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.classId) e.classId = "Class is required.";
    if (!form.guardian.trim()) e.guardian = "Parent/guardian name is required.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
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
      <Input label="Full Name" value={form.name} onChange={(e) => set("name", e.target.value)} error={errors.name} placeholder="Ahmed Abdi" />
      <div className="grid grid-cols-2 gap-4">
        <Select label="Gender" value={form.gender} onChange={(e) => set("gender", e.target.value)}>
          <option>Male</option>
          <option>Female</option>
        </Select>
        <Select label="Class" value={form.classId} onChange={(e) => set("classId", e.target.value)} error={errors.classId}>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </div>
      <Input label="Phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} error={errors.phone} placeholder="+252 61 234 5678" />
      <Input label="Parent / Guardian" value={form.guardian} onChange={(e) => set("guardian", e.target.value)} error={errors.guardian} placeholder="Mrs. Hodan Ali" />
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
