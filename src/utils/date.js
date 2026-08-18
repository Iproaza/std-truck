/** Consistent machine-readable key: YYYY-MM-DD (local time, no timezone surprises). */
export function todayKey() {
  const d = new Date();
  return toDateKey(d);
}

export function toDateKey(date) {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Display format: 12 Aug 2026 */
export function formatDisplayDate(dateKey) {
  try {
    const d = new Date(`${dateKey}T00:00:00`);
    return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return dateKey;
  }
}

export function formatDateTime(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch {
    return "—";
  }
}

export function nowIso() {
  return new Date().toISOString();
}
