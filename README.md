# EduTrack — Student Attendance Management System

A frontend-only school attendance management system (React + Vite + Tailwind CSS + React Router + Lucide React + LocalStorage + mock data). No backend of any kind.

## Getting started

```bash
npm install
npm run dev
```

## Demo accounts

```
Admin
  email:    admin@example.com
  password: admin123

Teacher (Ahmed Hassan — Mathematics, Grade 10A & 10B)
  email:    teacher@example.com
  password: teacher123
```

⚠️ This is a mock, frontend-only authentication system for demonstration. Sessions and all data live in `localStorage` in the browser — there is no server, no real password hashing, and nothing here should be treated as production-grade security.

## Core business rule

**One teacher = one subject, but that teacher can teach it to multiple classes.** Subject assignment happens once, in Admin → Teacher Assignments; a teacher never picks a subject themselves, including on the attendance page, where it's shown read-only.

## Data & persistence

Mock seed data lives in `src/data/*.js` and is written to `localStorage` on first run only (never overwritten afterwards). `src/utils/storage.js` centralizes every read/write. `src/context/DataContext.jsx` is the single source of truth for students, teachers, classes, subjects, and attendance — every page reads and mutates through it instead of touching storage directly.
