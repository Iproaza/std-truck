import React, { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import Input from "../../components/ui/Input.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useData } from "../../context/DataContext.jsx";
import { BookOpen } from "lucide-react";

function SubjectForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { name: "", code: "", description: "" });
  const [error, setError] = useState("");
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Subject name is required.");
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Subject Name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Mathematics" error={error} />
      <Input label="Subject Code" value={form.code} onChange={(e) => set("code", e.target.value)} placeholder="MATH101" />
      <Input label="Description" value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Brief description" />
      <div className="flex justify-end gap-3 mt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save Subject</Button>
      </div>
    </form>
  );
}

export default function Subjects() {
  const { ready, subjects, isSubjectAssigned, addSubject, updateSubject, deleteSubject } = useData();
  const [modal, setModal] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  if (!ready) return <Loader label="Loading subjects…" />;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button onClick={() => setModal({ mode: "add" })} icon={Plus}>
          Add Subject
        </Button>
      </div>

      {subjects.length === 0 ? (
        <EmptyState title="No subjects yet." message="Add your first subject to get started." action={<Button onClick={() => setModal({ mode: "add" })} icon={Plus}>Add Subject</Button>} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((s) => (
            <div key={s.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <span className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
                  <BookOpen size={18} />
                </span>
                <div className="flex gap-1.5">
                  <button aria-label={`Edit ${s.name}`} onClick={() => setModal({ mode: "edit", subject: s })} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
                    <Pencil size={14} />
                  </button>
                  <button aria-label={`Delete ${s.name}`} onClick={() => setToDelete(s)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-red-600 dark:hover:text-red-400">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-3">{s.name}</h3>
              <p className="text-xs text-slate-400">{s.code}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{s.description}</p>
              {isSubjectAssigned(s.id) && <p className="text-[11px] text-indigo-500 mt-3 font-medium">Assigned to a teacher</p>}
            </div>
          ))}
        </div>
      )}

      <Modal open={modal?.mode === "add" || modal?.mode === "edit"} onClose={() => setModal(null)} title={modal?.mode === "edit" ? "Edit Subject" : "Add Subject"}>
        <SubjectForm
          initial={modal?.subject}
          onCancel={() => setModal(null)}
          onSubmit={(data) => {
            if (modal.mode === "edit") updateSubject(modal.subject.id, data);
            else addSubject(data);
            setModal(null);
          }}
        />
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          const ok = deleteSubject(toDelete.id);
          if (ok) setToDelete(null);
          else setToDelete(null);
        }}
        title="Delete Subject"
        message={
          toDelete && isSubjectAssigned(toDelete.id)
            ? `${toDelete.name} is currently assigned to a teacher. Remove that assignment first, then delete.`
            : `Are you sure you want to delete ${toDelete?.name}? This cannot be undone.`
        }
        confirmLabel={toDelete && isSubjectAssigned(toDelete.id) ? "OK" : "Delete"}
        danger={!(toDelete && isSubjectAssigned(toDelete.id))}
      />
    </div>
  );
}
