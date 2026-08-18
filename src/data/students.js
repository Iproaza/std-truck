import { CLASSES_SEED } from "./classes.js";

const FIRST_NAMES = [
  "Ahmed", "Mohamed", "Yusuf", "Ibrahim", "Abdi", "Hassan", "Omar", "Ali",
  "Fatima", "Amina", "Khadija", "Hodan", "Sagal", "Ifrah", "Layla", "Sara",
  "Nasra", "Zainab", "Warsame", "Farah", "Deeqa", "Halima", "Bashir", "Nadia",
];
const LAST_NAMES = [
  "Abdi", "Hassan", "Ali", "Mohamed", "Warsame", "Farah", "Noor", "Jama",
  "Said", "Ismail", "Guuleed", "Omar", "Yusuf", "Elmi", "Aden", "Diriye",
];
const GENDERS = ["Male", "Female"];
const GUARDIANS = [
  "Mr. Abdi Warsame", "Mrs. Hodan Ali", "Mr. Omar Jama", "Mrs. Sagal Noor",
  "Mr. Farah Ismail", "Mrs. Layla Guuleed", "Mr. Bashir Elmi", "Mrs. Nasra Diriye",
];

function studentName(i) {
  return `${FIRST_NAMES[i % FIRST_NAMES.length]} ${LAST_NAMES[(i * 3 + 1) % LAST_NAMES.length]}`;
}

/**
 * Deterministic mock roster: ~9 students per class across all six classes.
 * Generated once and written to localStorage on first run — never
 * regenerated after that (see DataContext).
 */
export function buildInitialStudents() {
  const students = [];
  let counter = 1;
  CLASSES_SEED.forEach((cls, classIndex) => {
    const rosterSize = 8 + (classIndex % 3); // 8, 9, or 10 students
    for (let i = 0; i < rosterSize; i++) {
      const seed = classIndex * 11 + i;
      students.push({
        id: `stu_${counter}`,
        studentId: `S-${String(1000 + counter).padStart(4, "0")}`,
        name: studentName(seed),
        gender: GENDERS[seed % GENDERS.length],
        classId: cls.id,
        phone: `+252 61 3${String(100000 + counter * 17).slice(-6)}`,
        guardian: GUARDIANS[seed % GUARDIANS.length],
        status: seed % 13 === 0 ? "Inactive" : "Active",
      });
      counter++;
    }
  });
  return students;
}
