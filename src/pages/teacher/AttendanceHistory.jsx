import React, { useMemo, useState } from "react";
import Select from "../../components/ui/Select.jsx";
import Input from "../../components/ui/Input.jsx";
import DataTable from "../../components/ui/DataTable.jsx";
import Modal from "../../components/ui/Modal.jsx";
import { StatusBadge } from "../../components/ui/Badge.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useData } from "../../context/DataContext.jsx";
import { formatDisplayDate } from "../../utils/date.js";

export default function AttendanceHistory() {
  const { session } = useAuth();
  const { ready, teacherForUser, attendance, classById, subjectById, studentById } = useData();
  const [classFilter, setClassFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [viewing, setViewing] = useState(null);

  if (!ready) return <Loader label="Loading history…" />;
  const teacher = teacherForUser(session);
  if (!teacher) return <Loader label="No teacher record linked to this account." />;

  const myRecords = attendance.filter((a) => a.teacherId === teacher.id);
  const filtered = myRecords.filter((a) => {
    if (classFilter !== "All" && a.classId !== classFilter) return false;
    if (dateFilter && a.date !== dateFilter) return false;
    return true;
  });
  const sorted = [...filtered].sort((a, b) => (a.date < b.date ? 1 : -1));

  const columns = [
    { key: "date", label: "Date", render: (r) => formatDisplayDate(r.date) },
    { key: "class", label: "Class", render: (r) => classById(r.classId)?.name },
    { key: "subject", label: "Subject", render: (r) => subjectById(r.subjectId)?.name },
    { key: "present", label: "Present", render: (r) => r.records.filter((x) => x.status === "Present").length },
    { key: "absent", label: "Absent", render: (r) => r.records.filter((x) => x.status === "Absent").length },
    { key: "late", label: "Late", render: (r) => r.records.filter((x) => x.status === "Late").length },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Select label="Class" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
          <option value="All">All Classes</option>
          {teacher.classIds.map((id) => (
            <option key={id} value={id}>
              {classById(id)?.name}
            </option>
          ))}
        </Select>
        <Input type="date" label="Date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
      </div>

      <DataTable columns={columns} rows={sorted} onRowClick={setViewing} emptyTitle="No attendance history yet." emptyMessage="Records you save will show up here." />

      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing ? `${classById(viewing.classId)?.name} — ${formatDisplayDate(viewing.date)}` : ""}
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
