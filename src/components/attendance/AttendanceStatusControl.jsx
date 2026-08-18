import React from "react";
import { ATTENDANCE_STATUSES } from "../../context/DataContext.jsx";

const STYLES = {
  Present: "data-[on=true]:bg-emerald-600 data-[on=true]:text-white data-[on=true]:border-emerald-600",
  Absent: "data-[on=true]:bg-red-600 data-[on=true]:text-white data-[on=true]:border-red-600",
  Late: "data-[on=true]:bg-amber-500 data-[on=true]:text-white data-[on=true]:border-amber-500",
  Excused: "data-[on=true]:bg-blue-600 data-[on=true]:text-white data-[on=true]:border-blue-600",
};

/** Segmented Present/Absent/Late/Excused control for one student's row. */
export default function AttendanceStatusControl({ value, onChange }) {
  return (
    <div className="inline-flex flex-wrap gap-1.5" role="radiogroup" aria-label="Attendance status">
      {ATTENDANCE_STATUSES.map((status) => (
        <button
          key={status}
          type="button"
          role="radio"
          aria-checked={value === status}
          data-on={value === status}
          onClick={() => onChange(status)}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 transition-colors ${STYLES[status]}`}
        >
          {status}
        </button>
      ))}
    </div>
  );
}
