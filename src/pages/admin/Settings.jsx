import React from "react";
import { Sun, Moon, ShieldAlert } from "lucide-react";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../../components/ui/Button.jsx";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { session } = useAuth();

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <h2 className="font-bold text-slate-900 dark:text-white mb-1">Theme</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Choose how EduTrack looks on this device.</p>
        <div className="flex gap-3">
          <Button variant={theme === "light" ? "primary" : "outline"} icon={Sun} onClick={() => setTheme("light")}>
            Light
          </Button>
          <Button variant={theme === "dark" ? "primary" : "outline"} icon={Moon} onClick={() => setTheme("dark")}>
            Dark
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <h2 className="font-bold text-slate-900 dark:text-white mb-1">Account</h2>
        <div className="text-sm text-slate-500 dark:text-slate-400 mt-3 flex flex-col gap-1.5">
          <p>
            <span className="text-slate-400">Signed in as:</span> {session?.email}
          </p>
          <p>
            <span className="text-slate-400">Role:</span> <span className="capitalize">{session?.role}</span>
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-2xl p-4">
        <ShieldAlert size={15} className="shrink-0 mt-0.5" />
        <p>This is a frontend-only demo. All data lives in this browser's local storage — there is no account recovery, and clearing browser data will reset the app.</p>
      </div>
    </div>
  );
}
