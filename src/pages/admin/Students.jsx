import React, { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import SearchBox from "../../components/ui/SearchBox.jsx";
import Select from "../../components/ui/Select.jsx";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import ConfirmDialog from "../../components/ui/ConfirmDialog.jsx";
import DataTable from "../../components/ui/DataTable.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import usePagination from "../../components/ui/usePagination.js";
import { StatusBadge } from "../../components/ui/Badge.jsx";
import StudentForm from "../../components/students/StudentForm.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useData } from "../../context/DataContext.jsx";

export default function Students() {
  const { ready, students, classes, classById, addStudent, updateStudent, deleteStudent } = useData();
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState(null); // { mode: 'add' | 'edit' | 'view', student? }
  const [toDelete, setToDelete] = useState(null);

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q);
      const matchesClass = classFilter === "All" || s.classId === classFilter;
      const matchesStatus = statusFilter === "All" || s.status === statusFilter;
      return matchesQuery && matchesClass && matchesStatus;
    });
  }, [students, query, classFilter, statusFilter]);

  const { page, setPage, totalPages, pageItems } = usePagination(filtered, 10);

  if (!ready) return <Loader label="Loading students…" />;

  const columns = [
    { key: "studentId", label: "Student ID" },
    { key: "name", label: "Full Name" },
    { key: "gender", label: "Gender" },
    { key: "class", label: "Class", render: (s) => classById(s.classId)?.name || "—" },
    { key: "guardian", label: "Guardian" },
    { key: "status", label: "Status", render: (s) => <StatusBadge status={s.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (s) => (
        <div className="flex items-center gap-1.5">
          <button aria-label={`View ${s.name}`} onClick={() => setModal({ mode: "view", student: s })} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
            <Eye size={14} />
          </button>
          <button aria-label={`Edit ${s.name}`} onClick={() => setModal({ mode: "edit", student: s })} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
            <Pencil size={14} />
          </button>
          <button aria-label={`Delete ${s.name}`} onClick={() => setToDelete(s)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-red-600 dark:hover:text-red-400">
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBox value={query} onChange={setQuery} placeholder="Search by name or student ID…" className="flex-1" />
        <Select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="sm:w-48">
          <option value="All">All Classes</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="sm:w-40">
          <option value="All">All Statuses</option>
          <option>Active</option>
          <option>Inactive</option>
        </Select>
        <Button onClick={() => setModal({ mode: "add" })} icon={Plus} className="shrink-0">
          Add Student
        </Button>
      </div>

      <DataTable columns={columns} rows={pageItems} emptyTitle="No students found." emptyMessage="Try changing your search or filter." />
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <Modal open={modal?.mode === "add" || modal?.mode === "edit"} onClose={() => setModal(null)} title={modal?.mode === "edit" ? "Edit Student" : "Add Student"}>
        <StudentForm
          initial={modal?.student}
          submitLabel={modal?.mode === "edit" ? "Save Changes" : "Add Student"}
          onCancel={() => setModal(null)}
          onSubmit={(data) => {
            if (modal.mode === "edit") updateStudent(modal.student.id, data);
            else addStudent(data);
            setModal(null);
          }}
        />
      </Modal>

      <Modal open={modal?.mode === "view"} onClose={() => setModal(null)} title={modal?.student?.name}>
        {modal?.student && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Field label="Student ID" value={modal.student.studentId} />
            <Field label="Class" value={classById(modal.student.classId)?.name} />
            <Field label="Gender" value={modal.student.gender} />
            <Field label="Status" value={modal.student.status} />
            <Field label="Phone" value={modal.student.phone} />
            <Field label="Guardian" value={modal.student.guardian} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          deleteStudent(toDelete.id);
          setToDelete(null);
        }}
        title="Delete Student"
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
