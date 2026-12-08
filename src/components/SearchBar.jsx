export default function SearchBar({ query, onQuery, course, onCourse, courses }) {
  return (
    <div className="search">
      <input
        type="search"
        aria-label="Search students"
        placeholder="Search by name, email, phone or ID"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
      />
      <select aria-label="Filter by course" value={course} onChange={(e) => onCourse(e.target.value)}>
        <option value="">All courses</option>
        {courses.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
