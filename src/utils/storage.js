/**
 * Centralized localStorage access — every read is wrapped so a corrupted
 * or missing value never crashes the app. Nothing else in the codebase
 * touches window.localStorage directly.
 */

export const STORAGE_KEYS = {
  session: "att_session",
  theme: "att_theme",
  students: "att_students",
  teachers: "att_teachers",
  classes: "att_classes",
  subjects: "att_subjects",
  attendance: "att_attendance",
};

export function safeGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function safeRemove(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
