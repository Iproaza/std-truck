import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, GraduationCap, Building2, BookOpen, ClipboardList, CalendarCheck, BarChart3, UserCircle, Settings } from "lucide-react";
import Sidebar from "../components/layout/Sidebar.jsx";
import Navbar from "../components/layout/Navbar.jsx";

const ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/students", label: "Students", icon: Users },
  { to: "/admin/teachers", label: "Teachers", icon: GraduationCap },
  { to: "/admin/classes", label: "Classes", icon: Building2 },
  { to: "/admin/subjects", label: "Subjects", icon: BookOpen },
  { to: "/admin/assignments", label: "Teacher Assignments", icon: ClipboardList },
  { to: "/admin/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/profile", label: "Profile", icon: UserCircle },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

const TITLES = {
  "/admin": "Dashboard",
  "/admin/students": "Students",
  "/admin/teachers": "Teachers",
  "/admin/classes": "Classes",
  "/admin/subjects": "Subjects",
  "/admin/assignments": "Teacher Assignments",
  "/admin/attendance": "Attendance",
  "/admin/reports": "Reports",
  "/admin/profile": "Profile",
  "/admin/settings": "Settings",
};

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const title = TITLES[location.pathname] || "Admin";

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
