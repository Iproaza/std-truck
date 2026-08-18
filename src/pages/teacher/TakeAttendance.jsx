import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { CheckCheck, Save, AlertCircle, Info } from "lucide-react";
import Select from "../../components/ui/Select.jsx";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import AttendanceTable from "../../components/attendance/AttendanceTable.jsx";
import Loader from "../../components/ui/Loader.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useData, ATTENDANCE_STATUSES } from "../../context/DataContext.jsx";
import { todayKey, formatDisplayDate } from "../../utils/date.js";

export default function TakeAttendance() {
  const { session } = useAuth();
  const location = useLocation();
  const { ready, teacherForUser, subjectById, classById, studentsForClass, findAttendanceRecord, saveAttendance } = useData();

  const teacher = teacherForUser(session);
  const [classId, setClassId] = useState(location.state?.classId || teacher?.classIds?.[0] || "");
  const [date, setDate] = useState(todayKey());
  const [statuses, setStatuses] = useState({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const roster = useMemo(() => (classId ? studentsForClass(classId).filter((s) => s.status === "Active") : []), [classId, studentsForClass]);
  const existing = teacher ? findAttendanceRecord(date, classId, teacher.subjectId) : null;

  // Load existing statuses (edit mode) or reset when class/date changes.
  useEffect(() => {
    if (existing) {
      const map = {};
      existing.records.forEach((r) => (map[r.studentId] = r.status));
      setStatuses(map);
    } else {
      setStatuses({});
    }
    setError("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [classId, date, existing?.id]);

  if (!ready) return <Loader label="Loading…" />;
  if (!teacher) return <Loader label="No teacher record linked to this account." />;

  const subject = subjectById(teacher.subjectId);

  const markAllPresent = () => {
    const next = {};
    roster.forEach((s) => (next[s.id] = "Present"));
    setStatuses(next);
  };

  const setStatus = (studentId, status) => setStatuses((s) => ({ ...s, [studentId]: status }));

  const handleSave = () => {
    const missing = roster.filter((s) => !statuses[s.id]);
    if (missing.length > 0) {
      setError(`Please set a status for every student (${missing.length} remaining).`);
      return;
    }
    setSaving(true);
    const records = roster.map((s) => ({ studentId: s.id, status: statuses[s.id] }));
    saveAttendance({ date, classId, subjectId: teacher.subjectId, teacherId: teacher.id, records });
    setSaving(false);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
        <h2 className="font-bold text-slate-900 dark:text-white mb-4">Take Attendance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select label="Select Class" value={classId} onChange={(e) => setClassId(e.target.value)}>
            {teacher.classIds.map((id) => (
              <option key={id} value={id}>
                {classById(id)?.name}
              </option>
            ))}
          </Select>
          <Input type="date" label="Date" value={date} onChange={(e) => setDate(e.target.value)} max={todayKey()} />
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">Subject</p>
            <div className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-500 dark:text-slate-400">
              {subject?.name} <span className="text-[11px]">(auto-assigned)</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4 text-xs text-slate-500 dark:text-slate-400">
          <Info size={13} />
          Teacher: <span className="font-semibold text-slate-700 dark:text-slate-200">{teacher.name}</span> · Subject:{" "}
          <span className="font-semibold text-slate-700 dark:text-slate-200">{subject?.name}</span> · Class:{" "}
          <span className="font-semibold text-slate-700 dark:text-slate-200">{classById(classId)?.name}</span> · Date:{" "}
          <span className="font-semibold text-slate-700 dark:text-slate-200">{formatDisplayDate(date)}</span>
        </div>
        {existing && (
          <p className="mt-3 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-lg px-3 py-2">
            Attendance already exists for this class/subject/date — you're editing that record, not creating a duplicate.
          </p>
        )}
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <Button variant="outline" icon={CheckCheck} onClick={markAllPresent} disabled={roster.length === 0}>
          Mark All Present
        </Button>
        <div className="flex items-center gap-3">
          {error && (
            <p className="text-red-600 dark:text-red-400 text-xs flex items-center gap-1">
              <AlertCircle size={12} /> {error}
            </p>
          )}
          <Button icon={Save} onClick={handleSave} disabled={saving || roster.length === 0}>
            {existing ? "Update Attendance" : "Save Attendance"}
          </Button>
        </div>
      </div>

      <AttendanceTable students={roster} statuses={statuses} onStatusChange={setStatus} />
    </div>
  );
}
