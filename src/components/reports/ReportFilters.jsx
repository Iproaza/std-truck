import React from "react";
import Select from "../ui/Select.jsx";
import Input from "../ui/Input.jsx";

/**
 * Shared filter bar for report/history pages. Pass only the filters that
 * apply — e.g. teachers omit the "Teacher" filter on their own reports.
 */
export default function ReportFilters({ classes, subjects, teachers, statuses = ["Present", "Absent", "Late", "Excused"], value, onChange }) {
  const set = (k, v) => onChange({ ...value, [k]: v });

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      <Input type="date" label="Date" value={value.date || ""} onChange={(e) => set("date", e.target.value)} />
      {classes && (
        <Select label="Class" value={value.classId || "All"} onChange={(e) => set("classId", e.target.value)}>
          <option value="All">All Classes</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      )}
      {subjects && (
        <Select label="Subject" value={value.subjectId || "All"} onChange={(e) => set("subjectId", e.target.value)}>
          <option value="All">All Subjects</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </Select>
      )}
      {teachers && (
        <Select label="Teacher" value={value.teacherId || "All"} onChange={(e) => set("teacherId", e.target.value)}>
          <option value="All">All Teachers</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </Select>
      )}
      <Select label="Status" value={value.status || "All"} onChange={(e) => set("status", e.target.value)}>
        <option value="All">All Statuses</option>
        {statuses.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </Select>
    </div>
  );
}
