import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Loader from "../components/ui/Loader.jsx";

/**
 * Role-based route guard.
 * - Not logged in                → redirect to /login
 * - Logged in, wrong role        → redirect to that role's own dashboard
 * - Logged in, right role        → render the nested route
 */
export default function ProtectedRoute({ role }) {
  const { isAuthenticated, ready, session } = useAuth();
  const location = useLocation();

  if (!ready) return <Loader label="Checking session…" />;
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  if (role && session.role !== role) {
    return <Navigate to={session.role === "admin" ? "/admin" : "/teacher"} replace />;
  }
  return <Outlet />;
}
