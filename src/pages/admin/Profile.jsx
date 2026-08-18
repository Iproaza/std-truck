import React from "react";
import { Mail, Shield, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Profile() {
  const { session } = useAuth();
  const initials = (session?.name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="max-w-2xl">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <span className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-xl font-bold">
            {initials}
          </span>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{session?.name}</h1>
            <p className="text-slate-400 text-sm capitalize">{session?.role}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
          <InfoRow icon={Mail} label="Email" value={session?.email} />
          <InfoRow icon={Shield} label="Role" value="Administrator" />
          <InfoRow icon={User} label="Access" value="Full system access" />
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 shrink-0">
        <Icon size={15} />
      </span>
      <div>
        <p className="text-[11px] uppercase tracking-wide text-slate-400">{label}</p>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{value}</p>
      </div>
    </div>
  );
}
