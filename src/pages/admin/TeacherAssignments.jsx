import React, { useState } from "react";
import { Pencil } from "lucide-react";
import Modal from "../../components/ui/Modal.jsx";
import Button from "../../components/ui/Button.jsx";
import Select from "../../components/ui/Select.jsx";
import DataTable from "../../components/ui/DataTable.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useData } from "../../context/DataContext.jsx";

function AssignmentForm({ teacher, subjects, classes, onSubmit, onCancel }) {
  const [subjectId, setSubjectId] = useState(teacher.subjectId);
  const [classIds, setClassIds] = useState(teacher.classIds);

  const toggleClass = (id) => setClassIds((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <div className="flex flex-col gap-4">
      <Select label="Subject (exactly one)" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
        {subjects.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </Select>
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">Classes (any number)</p>
        <div className="flex flex-wrap gap-2">
          {classes.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => toggleClass(c.id)}
              aria-pressed={classIds.includes(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                classIds.includes(c.id)
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-2">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={() => onSubmit({ subjectId, classIds })}>Save Assignment</Button>
      </div>
    </div>
  );
}

export default function TeacherAssignments() {
  const { ready, teachers, subjects, classes, subjectById, classById, updateTeacherAssignment } = useData();
  const [editing, setEditing] = useState(null);

  if (!ready) return <Loader label="Loading assignments…" />;

  const columns = [
    { key: "name", label: "Teacher" },
    { key: "subject", label: "Subject", render: (t) => subjectById(t.subjectId)?.name || "Unassigned" },
    { key: "classes", label: "Classes", render: (t) => (t.classIds.length ? t.classIds.map((id) => classById(id)?.name).join(", ") : "None") },
    {
      key: "actions",
      label: "Actions",
      render: (t) => (
        <Button size="sm" variant="outline" icon={Pencil} onClick={() => setEditing(t)}>
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900 rounded-2xl p-4 text-sm text-indigo-700 dark:text-indigo-300">
        Every teacher holds exactly <strong>one</strong> subject, but can teach it across <strong>multiple</strong> classes. Change a teacher's
        subject or classes here — it takes effect immediately on their attendance page.
      </div>
      <DataTable columns={columns} rows={teachers} emptyTitle="No teachers yet." emptyMessage="Add teachers first, then assign subjects and classes." />

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing ? `Assign — ${editing.name}` : ""}>
        {editing && (
          <AssignmentForm
            teacher={editing}
            subjects={subjects}
            classes={classes}
            onCancel={() => setEditing(null)}
            onSubmit={(data) => {
              updateTeacherAssignment(editing.id, data);
              setEditing(null);
            }}
          />
        )}
      </Modal>
    </div>
  );
}
