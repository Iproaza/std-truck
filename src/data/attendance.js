import { TEACHERS_SEED } from "./teachers.js";
import { buildInitialStudents } from "./students.js";
import { toDateKey, nowIso } from "../utils/date.js";

const STATUSES = ["Present", "Present", "Present", "Present", "Late", "Absent", "Excused"];

function lastWeekdays(count) {
  const days = [];
  const d = new Date();
  while (days.length < count) {
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(toDateKey(d));
    d.setDate(d.getDate() - 1);
  }
  return days.reverse();
}

/**
 * Mock attendance history: each teacher takes attendance for their own
 * subject, in each of their assigned classes, on the last 5 school days.
 * Deterministic-ish pseudo-variety so History/Reports/percentages have
 * something real to show — generated once, then persisted like everything
 * else in DataContext.
 */
export function buildInitialAttendance() {
  const days = lastWeekdays(5);
  const students = buildInitialStudents();
  const records = [];
  let counter = 1;

  TEACHERS_SEED.forEach((teacher) => {
    teacher.classIds.forEach((classId) => {
      const roster = students.filter((s) => s.classId === classId && s.status === "Active");
      days.forEach((date, dayIndex) => {
        const studentRecords = roster.map((s, i) => {
          const seed = (dayIndex * 7 + i * 3 + teacher.name.length) % STATUSES.length;
          return { studentId: s.id, status: STATUSES[seed] };
        });
        records.push({
          id: `att_${counter}`,
          date,
          classId,
          subjectId: teacher.subjectId,
          teacherId: teacher.id,
          records: studentRecords,
          createdAt: nowIso(),
          updatedAt: nowIso(),
        });
        counter++;
      });
    });
  });

  return records;
}
