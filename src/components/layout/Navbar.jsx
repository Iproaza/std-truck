import React from "react";
import { Menu } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar({ title, onMenuClick }) {
  const { session } = useAuth();
  const initials = (session?.name || "?")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="lg:hidden w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0"
        >
          <Menu size={16} />
        </button>
        <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">{title}</h1>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <ThemeToggle />
        <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-slate-200 dark:border-slate-800">
          <span className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-xs font-bold">
            {initials}
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{session?.name}</p>
            <p className="text-[11px] text-slate-400 capitalize">{session?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
