import React, { useMemo } from "react";
import { CheckCircle2, XCircle, Clock, ShieldQuestion } from "lucide-react";
import StatCard from "../../components/ui/StatCard.jsx";
import BarList from "../../components/reports/BarList.jsx";
import DataTable from "../../components/ui/DataTable.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useData } from "../../context/DataContext.jsx";

export default function TeacherReports() {
  const { session } = useAuth();
  const { ready, teacherForUser, classById, attendance, studentsForClass, computeStudentStats } = useData();

  if (!ready) return <Loader label="Loading reports…" />;
  const teacher = teacherForUser(session);
  if (!teacher) return <Loader label="No teacher record linked to this account." />;

  const myRecords = attendance.filter((a) => a.teacherId === teacher.id);
  const entries = myRecords.flatMap((a) => a.records);
  const totals = {
    present: entries.filter((r) => r.status === "Present").length,
    absent: entries.filter((r) => r.status === "Absent").length,
    late: entries.filter((r) => r.status === "Late").length,
    excused: entries.filter((r) => r.status === "Excused").length,
  };

  const byClass = teacher.classIds
    .map((id) => ({
      label: classById(id)?.name || id,
      value: myRecords.filter((a) => a.classId === id).flatMap((a) => a.records).filter((r) => r.status === "Present").length,
      tone: "emerald",
    }))
    .filter((c) => c.value > 0);

  const roster = teacher.classIds.flatMap((id) => studentsForClass(id));
  const lowest = roster
    .map((s) => ({ student: s, stats: computeStudentStats(s.id) }))
    .filter((x) => x.stats.total > 0)
    .sort((a, b) => a.stats.rate - b.stats.rate)
    .slice(0, 8);

  const columns = [
    { key: "name", label: "Student", render: (x) => x.student.name },
    { key: "class", label: "Class", render: (x) => classById(x.student.classId)?.name },
    { key: "rate", label: "Attendance Rate", render: (x) => `${x.stats.rate}%` },
    { key: "absent", label: "Absent", render: (x) => x.stats.absent },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={CheckCircle2} label="Present" value={totals.present} tone="emerald" />
        <StatCard icon={XCircle} label="Absent" value={totals.absent} tone="red" />
        <StatCard icon={Clock} label="Late" value={totals.late} tone="amber" />
        <StatCard icon={ShieldQuestion} label="Excused" value={totals.excused} tone="blue" />
      </div>

      <BarList title="Present Count by My Class" items={byClass.length ? byClass : [{ label: "No data yet", value: 0, tone: "slate" }]} />

      <div>
        <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Students Needing Attention</h2>
        <DataTable columns={columns} rows={lowest} emptyTitle="Not enough attendance data yet." />
      </div>
    </div>
  );
}
