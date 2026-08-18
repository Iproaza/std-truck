import React from "react";

const base =
  "w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors";

export default function Input({ label, error, className = "", id, ...props }) {
  const inputId = id || props.name;
  return (
    <div>
      {label && (
        <label htmlFor={inputId} className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 block mb-1.5">
          {label}
        </label>
      )}
      <input id={inputId} className={`${base} ${className}`} {...props} />
      {error && <p className="text-red-600 dark:text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
