import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { ToastProvider } from "./context/ToastContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { DataProvider } from "./context/DataContext.jsx";

import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import TeacherLayout from "./layouts/TeacherLayout.jsx";

import Login from "./pages/auth/Login.jsx";

import AdminDashboard from "./pages/admin/Dashboard.jsx";
import AdminStudents from "./pages/admin/Students.jsx";
import AdminTeachers from "./pages/admin/Teachers.jsx";
import AdminClasses from "./pages/admin/Classes.jsx";
import AdminSubjects from "./pages/admin/Subjects.jsx";
import AdminAssignments from "./pages/admin/TeacherAssignments.jsx";
import AdminAttendance from "./pages/admin/Attendance.jsx";
import AdminReports from "./pages/admin/Reports.jsx";
import AdminProfile from "./pages/admin/Profile.jsx";
import AdminSettings from "./pages/admin/Settings.jsx";

import TeacherDashboard from "./pages/teacher/Dashboard.jsx";
import TeacherMyClasses from "./pages/teacher/MyClasses.jsx";
import TeacherTakeAttendance from "./pages/teacher/TakeAttendance.jsx";
import TeacherAttendanceHistory from "./pages/teacher/AttendanceHistory.jsx";
import TeacherReports from "./pages/teacher/Reports.jsx";
import TeacherProfile from "./pages/teacher/Profile.jsx";
import TeacherSettings from "./pages/teacher/Settings.jsx";

export default function App() {
  return (
    <ToastProvider>
      <ThemeProvider>
        <AuthProvider>
          <DataProvider>
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route element={<ProtectedRoute role="admin" />}>
                <Route element={<AdminLayout />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/students" element={<AdminStudents />} />
                  <Route path="/admin/teachers" element={<AdminTeachers />} />
                  <Route path="/admin/classes" element={<AdminClasses />} />
                  <Route path="/admin/subjects" element={<AdminSubjects />} />
                  <Route path="/admin/assignments" element={<AdminAssignments />} />
                  <Route path="/admin/attendance" element={<AdminAttendance />} />
                  <Route path="/admin/reports" element={<AdminReports />} />
                  <Route path="/admin/profile" element={<AdminProfile />} />
                  <Route path="/admin/settings" element={<AdminSettings />} />
                </Route>
              </Route>

              <Route element={<ProtectedRoute role="teacher" />}>
                <Route element={<TeacherLayout />}>
                  <Route path="/teacher" element={<TeacherDashboard />} />
                  <Route path="/teacher/classes" element={<TeacherMyClasses />} />
                  <Route path="/teacher/attendance" element={<TeacherTakeAttendance />} />
                  <Route path="/teacher/history" element={<TeacherAttendanceHistory />} />
                  <Route path="/teacher/reports" element={<TeacherReports />} />
                  <Route path="/teacher/profile" element={<TeacherProfile />} />
                  <Route path="/teacher/settings" element={<TeacherSettings />} />
                </Route>
              </Route>

              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </DataProvider>
        </AuthProvider>
      </ThemeProvider>
    </ToastProvider>
  );
}
