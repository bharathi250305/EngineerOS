import { useState, useEffect } from "react";
import Task from "./Task";
import "./taskcard.css";

function TaskCard() {
  const defaultTasks = [
    { id: 1, name: "Certification (1 hour)", completed: false },
    { id: 2, name: "Embedded / PLC Practice", completed: false },
    { id: 3, name: "EngineerOS Development", completed: false },
    { id: 4, name: "Write Technical Blog", completed: false },
    { id: 5, name: "Apply 5 Jobs", completed: false },
    { id: 6, name: "Resume Review", completed: false },
  ];

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : defaultTasks;
  });

  const [newTask, setNewTask] = useState("");

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTaskName, setEditedTaskName] = useState("");

  // NEW
  const [lastDeletedTask, setLastDeletedTask] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function addTask() {
    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      name: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  }

  // UPDATED
  function deleteTask(id) {
    const deletedTask = tasks.find((task) => task.id === id);

    setLastDeletedTask(deletedTask);

    setTasks(tasks.filter((task) => task.id !== id));
  }

  // NEW
  function undoDelete() {
    if (!lastDeletedTask) return;

    setTasks([...tasks, lastDeletedTask]);

    setLastDeletedTask(null);
  }

  function startEditing(task) {
    setEditingTaskId(task.id);
    setEditedTaskName(task.name);
  }

  function saveTask(id) {
    if (editedTaskName.trim() === "") return;

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, name: editedTaskName }
          : task
      )
    );

    setEditingTaskId(null);
    setEditedTaskName("");
  }

  function cancelEditing() {
    setEditingTaskId(null);
    setEditedTaskName("");
  }

  return (
    <div className="task-card">
      <h2>EngineerOS</h2>

      <p>
        {completedTasks} / {tasks.length} Completed
      </p>

      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          isEditing={editingTaskId === task.id}
          editedTaskName={editedTaskName}
          setEditedTaskName={setEditedTaskName}
          onToggle={() => toggleTask(task.id)}
          onDelete={() => deleteTask(task.id)}
          onEdit={() => startEditing(task)}
          onSave={() => saveTask(task.id)}
          onCancel={cancelEditing}
        />
      ))}

      {/* Undo Button */}
      {lastDeletedTask && (
        <button onClick={undoDelete}>
          Undo Delete
        </button>
      )}

      <div className="add-task">
        <input
          type="text"
          placeholder="Enter today's task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />

        <button onClick={addTask}>+</button>
      </div>
    </div>
  );
}

export default TaskCard;