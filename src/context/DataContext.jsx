import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { safeGet, safeSet, STORAGE_KEYS } from "../utils/storage.js";
import { generateId } from "../utils/id.js";
import { nowIso, todayKey } from "../utils/date.js";
import { SUBJECTS_SEED } from "../data/subjects.js";
import { CLASSES_SEED } from "../data/classes.js";
import { TEACHERS_SEED } from "../data/teachers.js";
import { buildInitialStudents } from "../data/students.js";
import { buildInitialAttendance } from "../data/attendance.js";
import { useToast } from "./ToastContext.jsx";

const DataContext = createContext(null);

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within a DataProvider");
  return ctx;
}

export const ATTENDANCE_STATUSES = ["Present", "Absent", "Late", "Excused"];

/**
 * Single source of truth for students, teachers, classes, subjects, and
 * attendance. Every page reads and mutates through this context instead of
 * touching localStorage directly — keeps the "one teacher, one subject,
 * many classes" rule and the duplicate-attendance guard enforced in one
 * place.
 */
export function DataProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [ready, setReady] = useState(false);
  const { showToast } = useToast();

  // Seed once, on first run only — never overwrite existing data afterwards.
  useEffect(() => {
    let s = safeGet(STORAGE_KEYS.students, null);
    let t = safeGet(STORAGE_KEYS.teachers, null);
    let c = safeGet(STORAGE_KEYS.classes, null);
    let sub = safeGet(STORAGE_KEYS.subjects, null);
    let a = safeGet(STORAGE_KEYS.attendance, null);

    if (!c || c.length === 0) c = CLASSES_SEED;
    if (!sub || sub.length === 0) sub = SUBJECTS_SEED;
    if (!t || t.length === 0) t = TEACHERS_SEED;
    if (!s || s.length === 0) s = buildInitialStudents();
    if (!a) a = buildInitialAttendance();

    safeSet(STORAGE_KEYS.classes, c);
    safeSet(STORAGE_KEYS.subjects, sub);
    safeSet(STORAGE_KEYS.teachers, t);
    safeSet(STORAGE_KEYS.students, s);
    safeSet(STORAGE_KEYS.attendance, a);

    setClasses(c);
    setSubjects(sub);
    setTeachers(t);
    setStudents(s);
    setAttendance(a);
    setReady(true);
  }, []);

  const persistStudents = (next) => { setStudents(next); safeSet(STORAGE_KEYS.students, next); };
  const persistTeachers = (next) => { setTeachers(next); safeSet(STORAGE_KEYS.teachers, next); };
  const persistClasses = (next) => { setClasses(next); safeSet(STORAGE_KEYS.classes, next); };
  const persistSubjects = (next) => { setSubjects(next); safeSet(STORAGE_KEYS.subjects, next); };
  const persistAttendance = (next) => { setAttendance(next); safeSet(STORAGE_KEYS.attendance, next); };

  /* ---------------------------- lookups ---------------------------- */
  const classById = (id) => classes.find((c) => c.id === id);
  const subjectById = (id) => subjects.find((s) => s.id === id);
  const teacherById = (id) => teachers.find((t) => t.id === id);
  const studentById = (id) => students.find((s) => s.id === id);
  const studentsForClass = (classId) => students.filter((s) => s.classId === classId);
  const teacherForUser = (session) => (session?.teacherId ? teacherById(session.teacherId) : null);

  /* ---------------------------- students ---------------------------- */
  const addStudent = (data) => {
    const student = { ...data, id: generateId("stu"), studentId: data.studentId || `S-${generateId("").slice(3, 8).toUpperCase()}` };
    persistStudents([student, ...students]);
    showToast("Student added successfully.");
    return student;
  };
  const updateStudent = (id, data) => {
    persistStudents(students.map((s) => (s.id === id ? { ...s, ...data, id } : s)));
    showToast("Student updated successfully.");
  };
  const deleteStudent = (id) => {
    persistStudents(students.filter((s) => s.id !== id));
    showToast("Student deleted successfully.");
  };

  /* ---------------------------- teachers ---------------------------- */
  const addTeacher = (data) => {
    // "One teacher, one subject" is structural here — subjectId is a single
    // field, never an array, so it can't hold more than one assignment.
    const teacher = {
      ...data,
      id: generateId("tch"),
      teacherId: data.teacherId || `T-${generateId("").slice(3, 8).toUpperCase()}`,
      classIds: data.classIds || [],
    };
    persistTeachers([teacher, ...teachers]);
    showToast("Teacher added successfully.");
    return teacher;
  };
  const updateTeacher = (id, data) => {
    persistTeachers(teachers.map((t) => (t.id === id ? { ...t, ...data, id } : t)));
    showToast("Teacher updated successfully.");
  };
  const deleteTeacher = (id) => {
    persistTeachers(teachers.filter((t) => t.id !== id));
    showToast("Teacher deleted successfully.");
  };
  const updateTeacherAssignment = (id, { subjectId, classIds }) => {
    persistTeachers(teachers.map((t) => (t.id === id ? { ...t, subjectId, classIds } : t)));
    showToast("Teacher assignment updated successfully.");
  };

  /* ---------------------------- classes ---------------------------- */
  const addClass = (data) => {
    const cls = { ...data, id: generateId("cls") };
    persistClasses([cls, ...classes]);
    showToast("Class added successfully.");
    return cls;
  };
  const updateClass = (id, data) => {
    persistClasses(classes.map((c) => (c.id === id ? { ...c, ...data, id } : c)));
    showToast("Class updated successfully.");
  };
  const deleteClass = (id) => {
    persistClasses(classes.filter((c) => c.id !== id));
    showToast("Class deleted successfully.");
  };

  /* ---------------------------- subjects ---------------------------- */
  const isSubjectAssigned = (id) => teachers.some((t) => t.subjectId === id);
  const addSubject = (data) => {
    const subject = { ...data, id: generateId("sub") };
    persistSubjects([subject, ...subjects]);
    showToast("Subject added successfully.");
    return subject;
  };
  const updateSubject = (id, data) => {
    persistSubjects(subjects.map((s) => (s.id === id ? { ...s, ...data, id } : s)));
    showToast("Subject updated successfully.");
  };
  const deleteSubject = (id) => {
    if (isSubjectAssigned(id)) {
      showToast("This subject is assigned to a teacher — remove that assignment first.", "error");
      return false;
    }
    persistSubjects(subjects.filter((s) => s.id !== id));
    showToast("Subject deleted successfully.");
    return true;
  };

  /* ---------------------------- attendance ---------------------------- */
  const findAttendanceRecord = (date, classId, subjectId) =>
    attendance.find((a) => a.date === date && a.classId === classId && a.subjectId === subjectId);

  // Unique by (date + class + subject). If a record already exists, this
  // updates it in place instead of creating a duplicate.
  const saveAttendance = ({ date, classId, subjectId, teacherId, records }) => {
    const existing = findAttendanceRecord(date, classId, subjectId);
    if (existing) {
      persistAttendance(attendance.map((a) => (a.id === existing.id ? { ...a, records, updatedAt: nowIso() } : a)));
      showToast("Attendance updated successfully.");
      return existing.id;
    }
    const record = { id: generateId("att"), date, classId, subjectId, teacherId, records, createdAt: nowIso(), updatedAt: nowIso() };
    persistAttendance([record, ...attendance]);
    showToast("Attendance saved successfully.");
    return record.id;
  };

  const computeStudentStats = (studentId) => {
    const relevant = attendance.flatMap((a) => a.records.filter((r) => r.studentId === studentId).map((r) => ({ ...r, date: a.date, subjectId: a.subjectId })));
    const total = relevant.length;
    const present = relevant.filter((r) => r.status === "Present").length;
    const absent = relevant.filter((r) => r.status === "Absent").length;
    const late = relevant.filter((r) => r.status === "Late").length;
    const excused = relevant.filter((r) => r.status === "Excused").length;
    const rate = total === 0 ? 0 : Math.round((present / total) * 100);
    return { total, present, absent, late, excused, rate, history: relevant.sort((a, b) => (a.date < b.date ? 1 : -1)) };
  };

  const todaysSummary = useMemo(() => {
    const today = todayKey();
    const todays = attendance.filter((a) => a.date === today);
    const all = todays.flatMap((a) => a.records);
    return {
      present: all.filter((r) => r.status === "Present").length,
      absent: all.filter((r) => r.status === "Absent").length,
      late: all.filter((r) => r.status === "Late").length,
      excused: all.filter((r) => r.status === "Excused").length,
    };
  }, [attendance]);

  const value = {
    ready,
    students, teachers, classes, subjects, attendance,
    classById, subjectById, teacherById, studentById, studentsForClass, teacherForUser,
    addStudent, updateStudent, deleteStudent,
    addTeacher, updateTeacher, deleteTeacher, updateTeacherAssignment,
    addClass, updateClass, deleteClass,
    addSubject, updateSubject, deleteSubject, isSubjectAssigned,
    findAttendanceRecord, saveAttendance, computeStudentStats, todaysSummary,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
