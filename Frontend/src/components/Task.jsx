import "./task.css";

function Task({
  task,
  isEditing,
  editedTaskName,
  setEditedTaskName,
  onToggle,
  onDelete,
  onEdit,
  onSave,
  onCancel,
}) {
  return (
    <div className="task">
      <div className="task-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
        />

        {isEditing ? (
          <input
            type="text"
            value={editedTaskName}
            onChange={(e) =>
              setEditedTaskName(e.target.value)
            }
          />
        ) : (
          <span
            className={task.completed ? "completed" : ""}
          >
            {task.name}
          </span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button onClick={onSave}>✔</button>
            <button onClick={onCancel}>✖</button>
          </>
        ) : (
          <>
            <button onClick={onEdit}>✏️</button>
            <button onClick={onDelete}>🗑️</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Task;