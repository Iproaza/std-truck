import React from "react";

const TONES = {
  slate: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
  green: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
  red: "bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800",
  amber: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
  blue: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
  indigo: "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-800",
};

export default function Badge({ children, tone = "slate", className = "" }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${TONES[tone]} ${className}`}>
      {children}
    </span>
  );
}

const STATUS_TONE = { Present: "green", Absent: "red", Late: "amber", Excused: "blue", Active: "green", Inactive: "slate" };

export function StatusBadge({ status }) {
  return <Badge tone={STATUS_TONE[status] || "slate"}>{status}</Badge>;
}
