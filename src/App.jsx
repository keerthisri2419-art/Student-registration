import { useMemo, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import SearchBar from "./components/SearchBar.jsx";
import ConfirmDialog from "./components/ConfirmDialog.jsx";
import useLocalStorage from "./utils/useLocalStorage.js";
import { COURSES } from "./utils/validate.js";

const makeId = (students) => {
  const max = students.reduce((m, s) => Math.max(m, parseInt(s.id.slice(3), 10) || 0), 0);
  return `STU${String(max + 1).padStart(3, "0")}`;
};

export default function App() {
  const [students, setStudents] = useLocalStorage("student-registry:v1", []);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState("");
  const [notice, setNotice] = useState("");

  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 2500);
  };

  const handleSave = (data) => {
    if (editing) {
      setStudents((prev) => prev.map((s) => (s.id === editing.id ? { ...s, ...data } : s)));
      flash(`Saved changes to ${data.name}.`);
      setEditing(null);
    } else {
      setStudents((prev) => [{ id: makeId(prev), createdAt: Date.now(), ...data }, ...prev]);
      flash(`Registered ${data.name}.`);
    }
  };

  const handleEdit = (student) => {
    setEditing(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const confirmDelete = () => {
    setStudents((prev) => prev.filter((s) => s.id !== toDelete.id));
    if (editing?.id === toDelete.id) setEditing(null);
    flash(`Deleted ${toDelete.name}.`);
    setToDelete(null);
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter(
      (s) =>
        (!course || s.course === course) &&
        (!q || [s.name, s.email, s.phone, s.id].some((f) => f.toLowerCase().includes(q)))
    );
  }, [students, query, course]);

  return (
    <div className="app">
      <header className="masthead">
        <div>
          <h1>Student Registration</h1>
          <p className="sub">Register, search, edit and manage student records</p>
        </div>
        <div className="owner">
          <strong>B. Keerthi Sri</strong>
          <a href="mailto:keerthisri241@gmail.com">keerthisri241@gmail.com</a>
        </div>
        <div className="stats">
          <span className="stat-num">{students.length}</span>
          <span className="stat-label">{students.length === 1 ? "student" : "students"} enrolled</span>
        </div>
      </header>

      <main className="layout">
        <aside>
          <StudentForm students={students} editing={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        </aside>

        <section className="panel records" aria-label="Student records">
          <div className="records-head">
            <h2>Records</h2>
            <span className="count">Showing {visible.length} of {students.length}</span>
          </div>
          <SearchBar query={query} onQuery={setQuery} course={course} onCourse={setCourse} courses={COURSES} />
          <StudentList students={visible} total={students.length} editingId={editing?.id} onEdit={handleEdit} onDelete={setToDelete} />
        </section>
      </main>

      <ConfirmDialog student={toDelete} onConfirm={confirmDelete} onCancel={() => setToDelete(null)} />
      <footer className="footer">Student Registration App · Built by B. Keerthi Sri · keerthisri241@gmail.com</footer>
      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  );
}
