import React, { useState } from "react";
import { Plus, Pencil, Trash2, Users } from "lucide-react";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import Input from "../../components/ui/Input.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useData } from "../../context/DataContext.jsx";

function ClassForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { name: "", grade: "", section: "" });
  const [error, setError] = useState("");
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Class name is required.");
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Class Name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Grade 10A" error={error} />
      <div className="grid grid-cols-2 gap-4">
        <Input label="Grade" value={form.grade} onChange={(e) => set("grade", e.target.value)} placeholder="10" />
        <Input label="Section" value={form.section} onChange={(e) => set("section", e.target.value)} placeholder="A" />
      </div>
      <div className="flex justify-end gap-3 mt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save Class</Button>
      </div>
    </form>
  );
}

export default function Classes() {
  const { ready, classes, students, teachers, subjectById, addClass, updateClass, deleteClass } = useData();
  const [modal, setModal] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [viewing, setViewing] = useState(null);

  if (!ready) return <Loader label="Loading classes…" />;

  const teachersFor = (classId) => teachers.filter((t) => t.classIds.includes(classId));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button onClick={() => setModal({ mode: "add" })} icon={Plus}>
          Add Class
        </Button>
      </div>

      {classes.length === 0 ? (
        <EmptyState title="No classes yet." message="Add your first class to get started." action={<Button onClick={() => setModal({ mode: "add" })} icon={Plus}>Add Class</Button>} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {classes.map((c) => {
            const roster = students.filter((s) => s.classId === c.id);
            const classTeachers = teachersFor(c.id);
            return (
              <div key={c.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{c.name}</h3>
                    <p className="text-xs text-slate-400">
                      Grade {c.grade} · Section {c.section}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <button aria-label={`Edit ${c.name}`} onClick={() => setModal({ mode: "edit", cls: c })} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
                      <Pencil size={14} />
                    </button>
                    <button aria-label={`Delete ${c.name}`} onClick={() => setToDelete(c)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-red-600 dark:hover:text-red-400">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <button onClick={() => setViewing(c)} className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-4 hover:text-indigo-600 dark:hover:text-indigo-400">
                  <Users size={14} /> {roster.length} students
                </button>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {classTeachers.length === 0 && <span className="text-xs text-slate-400">No teacher assigned</span>}
                  {classTeachers.map((t) => (
                    <span key={t.id} className="text-[11px] px-2 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 font-medium">
                      {t.name} · {subjectById(t.subjectId)?.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={modal?.mode === "add" || modal?.mode === "edit"} onClose={() => setModal(null)} title={modal?.mode === "edit" ? "Edit Class" : "Add Class"}>
        <ClassForm
          initial={modal?.cls}
          onCancel={() => setModal(null)}
          onSubmit={(data) => {
            if (modal.mode === "edit") updateClass(modal.cls.id, data);
            else addClass(data);
            setModal(null);
          }}
        />
      </Modal>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing ? `${viewing.name} — Students` : ""} size="lg">
        {viewing && (
          <div className="flex flex-col gap-2">
            {students.filter((s) => s.classId === viewing.id).map((s) => (
              <div key={s.id} className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 last:border-0">
                <span className="text-slate-800 dark:text-slate-100 font-medium">{s.name}</span>
                <span className="text-xs text-slate-400">{s.studentId}</span>
              </div>
            ))}
            {students.filter((s) => s.classId === viewing.id).length === 0 && <p className="text-sm text-slate-400">No students in this class yet.</p>}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          deleteClass(toDelete.id);
          setToDelete(null);
        }}
        title="Delete Class"
        message={`Are you sure you want to delete ${toDelete?.name}? This cannot be undone.`}
      />
    </div>
  );
}
