import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, AlertCircle, GraduationCap, ShieldAlert } from "lucide-react";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import ThemeToggle from "../../components/ui/ThemeToggle.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Login() {
  const { login, isAuthenticated, ready, session } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (ready && isAuthenticated) navigate(session.role === "admin" ? "/admin" : "/teacher");
  }, [ready, isAuthenticated, session, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const result = login(email, password);
    setSubmitting(false);
    if (result.ok) navigate(result.user.role === "admin" ? "/admin" : "/teacher");
    else setError(result.error);
  };

  const fillDemo = (role) => {
    if (role === "admin") {
      setEmail("admin@example.com");
      setPassword("admin123");
    } else {
      setEmail("teacher@example.com");
      setPassword("teacher123");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2.5 justify-center mb-8">
          <span className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
            <GraduationCap size={20} className="text-white" />
          </span>
          <span className="text-2xl font-bold text-slate-900 dark:text-white">EduTrack</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-7 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center">Sign in</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm text-center mt-1">Attendance management for your school.</p>
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-[38px] text-slate-400" />
              <Input label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" placeholder="you@example.com" />
            </div>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-[38px] text-slate-400" />
              <Input label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9" placeholder="••••••••" />
            </div>
            {error && (
              <p className="text-red-600 dark:text-red-400 text-xs flex items-center gap-1">
                <AlertCircle size={12} /> {error}
              </p>
            )}
            <Button type="submit" size="lg" className="w-full mt-1" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign In"}
            </Button>
          </form>

          <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[11px] text-slate-400 flex items-center gap-1 mb-2">
              <ShieldAlert size={12} /> Demo accounts — mock auth, not production security
            </p>
            <div className="flex gap-2">
              <button onClick={() => fillDemo("admin")} type="button" className="flex-1 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                Use Admin Demo
              </button>
              <button onClick={() => fillDemo("teacher")} type="button" className="flex-1 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                Use Teacher Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
