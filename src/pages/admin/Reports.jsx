import React, { useMemo, useState } from "react";
import { CheckCircle2, XCircle, Clock, ShieldQuestion } from "lucide-react";
import StatCard from "../../components/ui/StatCard.jsx";
import BarList from "../../components/reports/BarList.jsx";
import ReportFilters from "../../components/reports/ReportFilters.jsx";
import DataTable from "../../components/ui/DataTable.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useData } from "../../context/DataContext.jsx";

export default function Reports() {
  const { ready, attendance, classes, subjects, teachers, students, classById, subjectById, computeStudentStats } = useData();
  const [filters, setFilters] = useState({});

  const filteredRecords = useMemo(() => {
    return attendance.filter((a) => {
      if (filters.date && a.date !== filters.date) return false;
      if (filters.classId && filters.classId !== "All" && a.classId !== filters.classId) return false;
      if (filters.subjectId && filters.subjectId !== "All" && a.subjectId !== filters.subjectId) return false;
      if (filters.teacherId && filters.teacherId !== "All" && a.teacherId !== filters.teacherId) return false;
      return true;
    });
  }, [attendance, filters]);

  const entries = filteredRecords.flatMap((a) => a.records);
  const totals = {
    present: entries.filter((r) => r.status === "Present").length,
    absent: entries.filter((r) => r.status === "Absent").length,
    late: entries.filter((r) => r.status === "Late").length,
    excused: entries.filter((r) => r.status === "Excused").length,
  };

  const byClass = classes
    .map((c) => ({ label: c.name, value: filteredRecords.filter((a) => a.classId === c.id).flatMap((a) => a.records).filter((r) => r.status === "Present").length, tone: "emerald" }))
    .filter((c) => c.value > 0)
    .sort((a, b) => b.value - a.value);

  const bySubject = subjects
    .map((s) => ({ label: s.name, value: filteredRecords.filter((a) => a.subjectId === s.id).flatMap((a) => a.records).length, tone: "indigo" }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);

  const lowestAttendance = [...students]
    .map((s) => ({ student: s, stats: computeStudentStats(s.id) }))
    .filter((x) => x.stats.total > 0)
    .sort((a, b) => a.stats.rate - b.stats.rate)
    .slice(0, 8);

  if (!ready) return <Loader label="Loading reports…" />;

  const columns = [
    { key: "name", label: "Student", render: (x) => x.student.name },
    { key: "class", label: "Class", render: (x) => classById(x.student.classId)?.name },
    { key: "rate", label: "Attendance Rate", render: (x) => `${x.stats.rate}%` },
    { key: "present", label: "Present", render: (x) => x.stats.present },
    { key: "absent", label: "Absent", render: (x) => x.stats.absent },
  ];

  return (
    <div className="flex flex-col gap-6">
      <ReportFilters classes={classes} subjects={subjects} teachers={teachers} value={filters} onChange={setFilters} statuses={[]} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={CheckCircle2} label="Present (filtered)" value={totals.present} tone="emerald" />
        <StatCard icon={XCircle} label="Absent (filtered)" value={totals.absent} tone="red" />
        <StatCard icon={Clock} label="Late (filtered)" value={totals.late} tone="amber" />
        <StatCard icon={ShieldQuestion} label="Excused (filtered)" value={totals.excused} tone="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarList title="Present Count by Class" items={byClass.length ? byClass : [{ label: "No data for this filter", value: 0, tone: "slate" }]} />
        <BarList title="Records by Subject" items={bySubject.length ? bySubject : [{ label: "No data for this filter", value: 0, tone: "slate" }]} />
      </div>

      <div>
        <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Students With Lowest Attendance</h2>
        <DataTable columns={columns} rows={lowestAttendance} emptyTitle="Not enough attendance data yet." />
      </div>
    </div>
  );
}
