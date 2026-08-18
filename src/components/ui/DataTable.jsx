import React from "react";
import EmptyState from "./EmptyState.jsx";

/**
 * Generic table shell: pass `columns` (array of { key, label, render? })
 * and `rows`. Keeps every list page's markup consistent and responsive
 * (horizontal scroll inside the card, never the whole page).
 */
export default function DataTable({ columns, rows, emptyTitle = "No records found.", emptyMessage = "Try changing your search or filter.", onRowClick }) {
  if (rows.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
        <EmptyState title={emptyTitle} message={emptyMessage} />
      </div>
    );
  }
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide border-b border-slate-200 dark:border-slate-800">
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3 font-semibold whitespace-nowrap">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={row.id || ri}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={`border-b border-slate-100 dark:border-slate-800/70 last:border-0 ${
                onRowClick ? "cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50" : ""
              }`}
            >
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
