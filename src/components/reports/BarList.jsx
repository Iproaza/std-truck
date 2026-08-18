import React from "react";

const TONES = {
  emerald: "bg-emerald-500",
  red: "bg-red-500",
  amber: "bg-amber-500",
  blue: "bg-blue-500",
  indigo: "bg-indigo-500",
};

/**
 * Lightweight CSS bar chart — no charting library required. Each item is
 * { label, value, tone }; bars scale relative to the largest value.
 */
export default function BarList({ items, title }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
      {title && <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-4">{title}</h3>}
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-600 dark:text-slate-300 font-medium truncate pr-2">{item.label}</span>
              <span className="text-slate-400 shrink-0">{item.value}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full ${TONES[item.tone] || "bg-indigo-500"} transition-all duration-500`}
                style={{ width: `${(item.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
