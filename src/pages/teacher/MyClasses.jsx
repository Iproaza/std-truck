import React from "react";
import { useNavigate } from "react-router-dom";
import { Users } from "lucide-react";
import Button from "../../components/ui/Button.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useData } from "../../context/DataContext.jsx";

export default function MyClasses() {
  const { session } = useAuth();
  const { ready, teacherForUser, subjectById, classById, studentsForClass } = useData();
  const navigate = useNavigate();

  if (!ready) return <Loader label="Loading classes…" />;
  const teacher = teacherForUser(session);
  const subject = teacher && subjectById(teacher.subjectId);
  const myClasses = teacher ? teacher.classIds.map((id) => classById(id)).filter(Boolean) : [];

  if (myClasses.length === 0) {
    return <EmptyState icon={Users} title="No classes assigned yet." message="An admin needs to assign you to at least one class." />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {myClasses.map((c) => {
        const roster = studentsForClass(c.id);
        return (
          <div key={c.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{c.name}</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Grade {c.grade} · Section {c.section}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">{roster.length} Students</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Subject: {subject?.name}</p>
            <Button size="sm" className="mt-4 w-full" onClick={() => navigate("/teacher/attendance", { state: { classId: c.id } })}>
              Take Attendance
            </Button>
          </div>
        );
      })}
    </div>
  );
}
