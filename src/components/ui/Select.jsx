import React from "react";
import { ChevronDown } from "lucide-react";

const base =
  "w-full appearance-none bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg pl-3.5 pr-9 py-2.5 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors";

export default function Select({ label, error, className = "", id, children, ...props }) {
  const selectId = id || props.name;
  return (
    <div>
      {label && (
        <label htmlFor={selectId} className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 block mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <select id={selectId} className={`${base} ${className}`} {...props}>
          {children}
        </select>
        <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>
      {error && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
