import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

/**
 * Shared sidebar shell for both roles — takes its nav items as props so
 * AdminLayout and TeacherLayout each control their own menu (admin never
 * sees teacher-only items and vice versa).
 */
export default function Sidebar({ items, open, onClose }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800">
          <span className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
            <GraduationCap size={18} className="text-white" />
          </span>
          <div>
            <p className="font-bold text-slate-900 dark:text-white leading-none">EduTrack</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Attendance System</p>
          </div>
        </div>
        <nav className="p-3 flex flex-col gap-1 overflow-y-auto flex-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`
              }
            >
              <it.icon size={16} /> {it.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
