import React, { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import SearchBox from "../../components/ui/SearchBox.jsx";
import Select from "../../components/ui/Select.jsx";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import DataTable from "../../components/ui/DataTable.jsx";
import { StatusBadge } from "../../components/ui/Badge.jsx";
import TeacherForm from "../../components/teachers/TeacherForm.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useData } from "../../context/DataContext.jsx";

export default function Teachers() {
  const { ready, teachers, subjects, subjectById, classById, addTeacher, updateTeacher, deleteTeacher } = useData();
  const [query, setQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  const filtered = useMemo(() => {
    return teachers.filter((t) => {
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || t.name.toLowerCase().includes(q) || t.teacherId.toLowerCase().includes(q);
      const matchesSubject = subjectFilter === "All" || t.subjectId === subjectFilter;
      return matchesQuery && matchesSubject;
    });
  }, [teachers, query, subjectFilter]);

  if (!ready) return <Loader label="Loading teachers…" />;

  const columns = [
    { key: "teacherId", label: "Teacher ID" },
    { key: "name", label: "Full Name" },
    { key: "subject", label: "Subject", render: (t) => subjectById(t.subjectId)?.name || "—" },
    { key: "classes", label: "Classes", render: (t) => (t.classIds.length ? t.classIds.map((id) => classById(id)?.name).join(", ") : "—") },
    { key: "status", label: "Status", render: (t) => <StatusBadge status={t.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (t) => (
        <div className="flex items-center gap-1.5">
          <button aria-label={`View ${t.name}`} onClick={() => setModal({ mode: "view", teacher: t })} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
            <Eye size={14} />
          </button>
          <button aria-label={`Edit ${t.name}`} onClick={() => setModal({ mode: "edit", teacher: t })} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
            <Pencil size={14} />
          </button>
          <button aria-label={`Delete ${t.name}`} onClick={() => setToDelete(t)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-red-600 dark:hover:text-red-400">
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBox value={query} onChange={setQuery} placeholder="Search by name or teacher ID…" className="flex-1" />
        <Select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className="sm:w-52">
          <option value="All">All Subjects</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </Select>
        <Button onClick={() => setModal({ mode: "add" })} icon={Plus} className="shrink-0">
          Add Teacher
        </Button>
      </div>

      <DataTable columns={columns} rows={filtered} emptyTitle="No teachers found." emptyMessage="Try changing your search or filter." />

      <Modal open={modal?.mode === "add" || modal?.mode === "edit"} onClose={() => setModal(null)} title={modal?.mode === "edit" ? "Edit Teacher" : "Add Teacher"} size="lg">
        <TeacherForm
          initial={modal?.teacher}
          submitLabel={modal?.mode === "edit" ? "Save Changes" : "Add Teacher"}
          onCancel={() => setModal(null)}
          onSubmit={(data) => {
            if (modal.mode === "edit") updateTeacher(modal.teacher.id, data);
            else addTeacher(data);
            setModal(null);
          }}
        />
      </Modal>

      <Modal open={modal?.mode === "view"} onClose={() => setModal(null)} title={modal?.teacher?.name}>
        {modal?.teacher && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Field label="Teacher ID" value={modal.teacher.teacherId} />
            <Field label="Status" value={modal.teacher.status} />
            <Field label="Email" value={modal.teacher.email} />
            <Field label="Phone" value={modal.teacher.phone} />
            <Field label="Subject" value={subjectById(modal.teacher.subjectId)?.name} />
            <Field label="Classes" value={modal.teacher.classIds.map((id) => classById(id)?.name).join(", ") || "None"} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          deleteTeacher(toDelete.id);
          setToDelete(null);
        }}
        title="Delete Teacher"
        message={`Are you sure you want to delete ${toDelete?.name}? This cannot be undone.`}
      />
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-slate-400 mb-0.5">{label}</p>
      <p className="text-slate-800 dark:text-slate-100 font-medium">{value || "—"}</p>
    </div>
  );
}
