function Task({ name, completed, onToggle, onDelete }) {
  return (
    <div className="task">
      <div className="task-left">
        <input
          type="checkbox"
          checked={completed}
          onChange={onToggle}
        />

        <label className={completed ? "completed" : ""}>
          {name}
        </label>
      </div>

      <button
        className="delete-btn"
        onClick={onDelete}
      >
        🗑
      </button>
    </div>
  );
}

export default Task;