import React, { useMemo, useState } from "react";
import Modal from "../../components/ui/Modal.jsx";
import DataTable from "../../components/ui/DataTable.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import usePagination from "../../components/ui/usePagination.js";
import ReportFilters from "../../components/reports/ReportFilters.jsx";
import { StatusBadge } from "../../components/ui/Badge.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useData } from "../../context/DataContext.jsx";
import { formatDisplayDate } from "../../utils/date.js";

export default function Attendance() {
  const { ready, attendance, classes, subjects, teachers, classById, subjectById, teacherById, studentById } = useData();
  const [filters, setFilters] = useState({});
  const [viewing, setViewing] = useState(null);

  const filtered = useMemo(() => {
    return attendance.filter((a) => {
      if (filters.date && a.date !== filters.date) return false;
      if (filters.classId && filters.classId !== "All" && a.classId !== filters.classId) return false;
      if (filters.subjectId && filters.subjectId !== "All" && a.subjectId !== filters.subjectId) return false;
      if (filters.teacherId && filters.teacherId !== "All" && a.teacherId !== filters.teacherId) return false;
      if (filters.status && filters.status !== "All" && !a.records.some((r) => r.status === filters.status)) return false;
      return true;
    });
  }, [attendance, filters]);

  const sorted = [...filtered].sort((a, b) => (a.date < b.date ? 1 : -1));
  const { page, setPage, totalPages, pageItems } = usePagination(sorted, 10);

  if (!ready) return <Loader label="Loading attendance…" />;

  const columns = [
    { key: "date", label: "Date", render: (r) => formatDisplayDate(r.date) },
    { key: "class", label: "Class", render: (r) => classById(r.classId)?.name },
    { key: "subject", label: "Subject", render: (r) => subjectById(r.subjectId)?.name },
    { key: "teacher", label: "Teacher", render: (r) => teacherById(r.teacherId)?.name },
    { key: "present", label: "Present", render: (r) => r.records.filter((x) => x.status === "Present").length },
    { key: "absent", label: "Absent", render: (r) => r.records.filter((x) => x.status === "Absent").length },
    { key: "late", label: "Late", render: (r) => r.records.filter((x) => x.status === "Late").length },
  ];

  return (
    <div className="flex flex-col gap-4">
      <ReportFilters classes={classes} subjects={subjects} teachers={teachers} value={filters} onChange={setFilters} />
      <DataTable
        columns={columns}
        rows={pageItems}
        onRowClick={setViewing}
        emptyTitle="No attendance records found."
        emptyMessage="Try changing your filters, or check back once teachers have taken attendance."
      />
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing ? `${classById(viewing.classId)?.name} — ${subjectById(viewing.subjectId)?.name} — ${formatDisplayDate(viewing.date)}` : ""}
        size="lg"
      >
        {viewing && (
          <div className="flex flex-col gap-2">
            {viewing.records.map((r) => (
              <div key={r.studentId} className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 last:border-0">
                <span className="text-slate-800 dark:text-slate-100 font-medium">{studentById(r.studentId)?.name || "Unknown student"}</span>
                <StatusBadge status={r.status} />
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
