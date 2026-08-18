// Mock, frontend-only authentication. There is no server: this is a demo
// session, not a secure login. teacherId links a teacher account to its
// record in teachers.js so the app can filter to "my classes", etc.
export const MOCK_USERS = [
  { email: "admin@example.com", password: "admin123", role: "admin", name: "Admin User" },
  { email: "teacher@example.com", password: "teacher123", role: "teacher", name: "Ahmed Hassan", teacherId: "tch_ahmed" },
  { email: "mohamed.ali@example.com", password: "teacher123", role: "teacher", name: "Mohamed Ali", teacherId: "tch_mohamed" },
  { email: "yusuf.omar@example.com", password: "teacher123", role: "teacher", name: "Yusuf Omar", teacherId: "tch_yusuf" },
];
