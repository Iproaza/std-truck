import React from "react";

export default function Loader({ label = "Loading…" }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-slate-400 dark:text-slate-500 gap-3">
      <div className="w-7 h-7 rounded-full border-2 border-slate-300 dark:border-slate-700 border-t-indigo-500 animate-spin" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
