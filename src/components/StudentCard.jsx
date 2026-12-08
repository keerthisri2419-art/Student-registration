const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

const PALETTE = ["#e63946", "#f77f00", "#2a9d8f", "#3a86ff", "#8338ec", "#d6336c", "#2b9348"];
const colorFor = (text) => PALETTE[[...text].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];

export default function StudentCard({ student: s, active, onEdit, onDelete }) {
  return (
    <li className={`student ${active ? "active" : ""}`} style={{ borderLeftColor: colorFor(s.name) }}>
      <div className="avatar" aria-hidden="true" style={{ background: colorFor(s.name) }}>{initials(s.name)}</div>
      <div className="info">
        <div className="top" style={{ "--c": colorFor(s.name) }}>
          <h3>{s.name}</h3>
          <span className="id">{s.id}</span>
        </div>
        <p className="course">
          <span className="badge" style={{ background: colorFor(s.course) }}>{s.course}</span>
          <span className="badge year">{s.year}</span>
        </p>
        <dl>
          <div><dt>Email</dt><dd>{s.email}</dd></div>
          <div><dt>Phone</dt><dd>{s.phone}</dd></div>
          <div><dt>Born</dt><dd>{fmtDate(s.dob)}</dd></div>
          {s.address && <div><dt>Address</dt><dd>{s.address}</dd></div>}
        </dl>
      </div>
      <div className="card-actions">
        <button className="btn small" onClick={() => onEdit(s)}>Edit</button>
        <button className="btn small danger" onClick={() => onDelete(s)}>Delete</button>
      </div>
    </li>
  );
}
