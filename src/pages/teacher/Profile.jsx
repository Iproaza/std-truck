import React from "react";
import { Mail, Phone, BookOpen, Building2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useData } from "../../context/DataContext.jsx";
import Badge from "../../components/ui/Badge.jsx";

export default function TeacherProfile() {
  const { session } = useAuth();
  const { teacherForUser, subjectById, classById } = useData();
  const teacher = teacherForUser(session);
  const subject = teacher && subjectById(teacher.subjectId);
  const initials = (session?.name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="max-w-2xl">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <span className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-xl font-bold">
            {initials}
          </span>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{session?.name}</h1>
            <p className="text-slate-400 text-sm">{teacher?.teacherId}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
          <InfoRow icon={Mail} label="Email" value={teacher?.email || session?.email} />
          <InfoRow icon={Phone} label="Phone" value={teacher?.phone} />
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen size={15} className="text-slate-400" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Assigned Subject</p>
          </div>
          <Badge tone="indigo">{subject?.name || "Unassigned"}</Badge>
          <p className="text-[11px] text-slate-400 mt-1.5">Only an admin can change your subject assignment.</p>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <Building2 size={15} className="text-slate-400" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Assigned Classes</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {teacher?.classIds.map((id) => (
              <Badge key={id} tone="slate">
                {classById(id)?.name}
              </Badge>
            ))}
            {(!teacher || teacher.classIds.length === 0) && <p className="text-sm text-slate-400">No classes assigned yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 shrink-0">
        <Icon size={15} />
      </span>
      <div>
        <p className="text-[11px] uppercase tracking-wide text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{value || "—"}</p>
      </div>
    </div>
  );
}
