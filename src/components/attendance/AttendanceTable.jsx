import React from "react";
import AttendanceStatusControl from "./AttendanceStatusControl.jsx";
import EmptyState from "../ui/EmptyState.jsx";

export default function AttendanceTable({ students, statuses, onStatusChange }) {
  if (students.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
        <EmptyState title="No students in this class." message="Add students to this class before taking attendance." />
      </div>
    );
  }
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide border-b border-slate-200 dark:border-slate-800">
            <th className="px-4 py-3 font-semibold w-12">#</th>
            <th className="px-4 py-3 font-semibold">Student Name</th>
            <th className="px-4 py-3 font-semibold">Attendance</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={s.id} className="border-b border-slate-100 dark:border-slate-800/70 last:border-0">
              <td className="px-4 py-3 text-slate-400 font-mono text-xs">{String(i + 1).padStart(2, "0")}</td>
              <td className="px-4 py-3">
                <p className="font-medium text-slate-800 dark:text-slate-100">{s.name}</p>
                <p className="text-xs text-slate-400">{s.studentId}</p>
              </td>
              <td className="px-4 py-3">
                <AttendanceStatusControl value={statuses[s.id]} onChange={(status) => onStatusChange(s.id, status)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
