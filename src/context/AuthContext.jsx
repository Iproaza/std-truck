import React, { createContext, useContext, useEffect, useState } from "react";
import { safeGet, safeSet, safeRemove, STORAGE_KEYS } from "../utils/storage.js";
import { MOCK_USERS } from "../data/users.js";
import { useToast } from "./ToastContext.jsx";

const AuthContext = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}

// Mock, frontend-only session — there is no server validating credentials.
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    setSession(safeGet(STORAGE_KEYS.session, null));
    setReady(true);
  }, []);

  const login = (email, password) => {
    const match = MOCK_USERS.find((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);
    if (!match) return { ok: false, error: "Invalid email or password." };
    const { password: _pw, ...safeUser } = match;
    setSession(safeUser);
    safeSet(STORAGE_KEYS.session, safeUser);
    return { ok: true, user: safeUser };
  };

  const logout = () => {
    setSession(null);
    safeRemove(STORAGE_KEYS.session);
    showToast("Logged out.");
  };

  const value = { session, isAuthenticated: !!session, isAdmin: session?.role === "admin", isTeacher: session?.role === "teacher", ready, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
