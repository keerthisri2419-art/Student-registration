# Student Registration

**Author:** B. Keerthi Sri · keerthisri241@gmail.com

A student registration and management app built with **React 18 + Vite**.

## Features
- Register students (name, email, phone, date of birth, course, year, address)
- Form validation with inline errors (required fields, email format, 10-digit phone, age range, duplicate email)
- View all students as responsive cards
- Live search by name, email, phone or ID, plus a course filter
- Edit a student (the form switches to edit mode) and delete with a confirmation dialog
- Data persists in the browser via `localStorage`
- Responsive layout for desktop, tablet and mobile

## Concepts used
Components, props, `useState`, `useEffect`, `useMemo`, a custom hook (`useLocalStorage`), controlled inputs, lifting state up, conditional rendering.

## Run locally
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Structure
```
src/
  App.jsx                  state + CRUD logic
  components/
    StudentForm.jsx        registration / edit form with validation
    StudentList.jsx        list + empty states
    StudentCard.jsx        one student with Edit / Delete
    SearchBar.jsx          search + course filter
    ConfirmDialog.jsx      delete confirmation
    Field.jsx              label + input + error wrapper
  utils/
    validate.js            validation rules and constants
    useLocalStorage.js     persistence hook
```
