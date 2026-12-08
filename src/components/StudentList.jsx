import StudentCard from "./StudentCard.jsx";

export default function StudentList({ students, total, onEdit, onDelete, editingId }) {
  if (total === 0) {
    return (
      <div className="empty">
        <h3>No students yet</h3>
        <p>Use the form to register the first student.</p>
      </div>
    );
  }
  if (students.length === 0) {
    return (
      <div className="empty">
        <h3>No matches</h3>
        <p>Try a different name, email or course filter.</p>
      </div>
    );
  }
  return (
    <ul className="list">
      {students.map((s) => (
        <StudentCard key={s.id} student={s} active={s.id === editingId} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}
