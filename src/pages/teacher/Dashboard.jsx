import React from "react";
import { useNavigate } from "react-router-dom";
import { Users, CheckCircle2, XCircle, Clock, Percent } from "lucide-react";
import StatCard from "../../components/ui/StatCard.jsx";
import Button from "../../components/ui/Button.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useData } from "../../context/DataContext.jsx";
import { todayKey } from "../../utils/date.js";

export default function TeacherDashboard() {
  const { session } = useAuth();
  const { ready, teacherForUser, subjectById, classById, studentsForClass, attendance } = useData();
  const navigate = useNavigate();

  if (!ready) return <Loader label="Loading dashboard…" />;

  const teacher = teacherForUser(session);
  if (!teacher) return <Loader label="No teacher record linked to this account." />;

  const subject = subjectById(teacher.subjectId);
  const myClasses = teacher.classIds.map((id) => classById(id)).filter(Boolean);
  const totalStudents = myClasses.reduce((sum, c) => sum + studentsForClass(c.id).length, 0);

  const today = todayKey();
  const todaysRecords = attendance.filter((a) => a.teacherId === teacher.id && a.date === today).flatMap((a) => a.records);
  const myAllRecords = attendance.filter((a) => a.teacherId === teacher.id).flatMap((a) => a.records);
  const rate = myAllRecords.length === 0 ? 0 : Math.round((myAllRecords.filter((r) => r.status === "Present").length / myAllRecords.length) * 100);

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-indigo-600 rounded-2xl p-6 text-white">
        <p className="text-indigo-200 text-sm">Welcome back,</p>
        <h1 className="text-2xl font-bold">{session?.name}</h1>
        <div className="flex flex-wrap gap-6 mt-4 text-sm">
          <div>
            <p className="text-indigo-200 text-xs uppercase tracking-wide">Subject</p>
            <p className="font-semibold">{subject?.name || "Unassigned"}</p>
          </div>
          <div>
            <p className="text-indigo-200 text-xs uppercase tracking-wide">Assigned Classes</p>
            <p className="font-semibold">{myClasses.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard icon={Users} label="Total Students" value={totalStudents} tone="indigo" />
        <StatCard icon={CheckCircle2} label="Today's Present" value={todaysRecords.filter((r) => r.status === "Present").length} tone="emerald" />
        <StatCard icon={XCircle} label="Today's Absent" value={todaysRecords.filter((r) => r.status === "Absent").length} tone="red" />
        <StatCard icon={Clock} label="Today's Late" value={todaysRecords.filter((r) => r.status === "Late").length} tone="amber" />
        <StatCard icon={Percent} label="Attendance Rate" value={`${rate}%`} tone="blue" />
      </div>

      <div>
        <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">My Classes</h2>
        {myClasses.length === 0 ? (
          <p className="text-sm text-slate-400">No classes assigned yet — contact an admin.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {myClasses.map((c) => (
              <div key={c.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{c.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{studentsForClass(c.id).length} Students</p>
                <Button size="sm" className="mt-4 w-full" onClick={() => navigate("/teacher/attendance", { state: { classId: c.id } })}>
                  Take Attendance
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
