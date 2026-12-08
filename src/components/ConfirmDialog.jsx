export default function ConfirmDialog({ student, onConfirm, onCancel }) {
  if (!student) return null;
  return (
    <div className="backdrop" onClick={onCancel}>
      <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dlg-title" onClick={(e) => e.stopPropagation()}>
        <h3 id="dlg-title">Delete {student.name}?</h3>
        <p>This removes the record permanently. You can't undo it.</p>
        <div className="actions">
          <button className="btn danger solid" onClick={onConfirm} autoFocus>Delete student</button>
          <button className="btn" onClick={onCancel}>Keep student</button>
        </div>
      </div>
    </div>
  );
}
