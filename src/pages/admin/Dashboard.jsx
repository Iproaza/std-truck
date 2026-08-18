import React from "react";
import { Users, GraduationCap, Building2, BookOpen, CheckCircle2, XCircle, Clock } from "lucide-react";
import StatCard from "../../components/ui/StatCard.jsx";
import BarList from "../../components/reports/BarList.jsx";
import DataTable from "../../components/ui/DataTable.jsx";
import { StatusBadge } from "../../components/ui/Badge.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useData } from "../../context/DataContext.jsx";
import { formatDisplayDate } from "../../utils/date.js";

export default function Dashboard() {
  const { ready, students, teachers, classes, subjects, attendance, classById, subjectById, todaysSummary } = useData();

  if (!ready) return <Loader label="Loading dashboard…" />;

  // Classes with the highest absence rate, from all recorded attendance.
  const absenceByClass = classes
    .map((c) => {
      const records = attendance.filter((a) => a.classId === c.id).flatMap((a) => a.records);
      const absent = records.filter((r) => r.status === "Absent").length;
      return { label: c.name, value: absent, tone: "red" };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const recent = [...attendance]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.createdAt.localeCompare(a.createdAt)))
    .slice(0, 6);

  const columns = [
    { key: "date", label: "Date", render: (r) => formatDisplayDate(r.date) },
    { key: "class", label: "Class", render: (r) => classById(r.classId)?.name || "—" },
    { key: "subject", label: "Subject", render: (r) => subjectById(r.subjectId)?.name || "—" },
    { key: "present", label: "Present", render: (r) => r.records.filter((x) => x.status === "Present").length },
    { key: "absent", label: "Absent", render: (r) => r.records.filter((x) => x.status === "Absent").length },
    { key: "late", label: "Late", render: (r) => r.records.filter((x) => x.status === "Late").length },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Students" value={students.length} tone="indigo" />
        <StatCard icon={GraduationCap} label="Total Teachers" value={teachers.length} tone="blue" />
        <StatCard icon={Building2} label="Total Classes" value={classes.length} tone="amber" />
        <StatCard icon={BookOpen} label="Total Subjects" value={subjects.length} tone="slate" />
      </div>

      <div>
        <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Today's Attendance</h2>
        <div className="grid grid-cols-3 gap-4">
          <StatCard icon={CheckCircle2} label="Present" value={todaysSummary.present} tone="emerald" />
          <StatCard icon={XCircle} label="Absent" value={todaysSummary.absent} tone="red" />
          <StatCard icon={Clock} label="Late" value={todaysSummary.late} tone="amber" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarList title="Classes With Highest Absence" items={absenceByClass.length ? absenceByClass : [{ label: "No data yet", value: 0, tone: "slate" }]} />
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-3">Overview</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-slate-500 dark:text-slate-400">Excused today</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">{todaysSummary.excused}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-slate-500 dark:text-slate-400">Attendance records</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">{attendance.length}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-slate-500 dark:text-slate-400">Active students</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">{students.filter((s) => s.status === "Active").length}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-slate-500 dark:text-slate-400">Active teachers</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">{teachers.filter((t) => t.status === "Active").length}</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Recent Activity</h2>
        <DataTable columns={columns} rows={recent} emptyTitle="No attendance recorded yet." emptyMessage="Attendance taken by teachers will appear here." />
      </div>
    </div>
  );
}
