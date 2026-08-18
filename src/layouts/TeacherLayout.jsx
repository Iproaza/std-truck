import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, Building2, CalendarCheck, History, BarChart3, UserCircle, Settings } from "lucide-react";
import Sidebar from "../components/layout/Sidebar.jsx";
import Navbar from "../components/layout/Navbar.jsx";

const ITEMS = [
  { to: "/teacher", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/teacher/classes", label: "My Classes", icon: Building2 },
  { to: "/teacher/attendance", label: "Take Attendance", icon: CalendarCheck },
  { to: "/teacher/history", label: "Attendance History", icon: History },
  { to: "/teacher/reports", label: "Reports", icon: BarChart3 },
  { to: "/teacher/profile", label: "Profile", icon: UserCircle },
  { to: "/teacher/settings", label: "Settings", icon: Settings },
];

const TITLES = {
  "/teacher": "Dashboard",
  "/teacher/classes": "My Classes",
  "/teacher/attendance": "Take Attendance",
  "/teacher/history": "Attendance History",
  "/teacher/reports": "Reports",
  "/teacher/profile": "Profile",
  "/teacher/settings": "Settings",
};

export default function TeacherLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const title = TITLES[location.pathname] || "Teacher";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      <Sidebar items={ITEMS} open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Navbar title={title} onMenuClick={() => setOpen(true)} />
        <main className="p-4 sm:p-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
