import { useState, useEffect } from "react";
import Task from "./Task";
import "./taskcard.css";

function TaskCard() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    return [
      { id: 1, name: "Certification (1 hour)", completed: false },
      { id: 2, name: "Embedded / PLC Practice", completed: false },
      { id: 3, name: "EngineerOS Development", completed: false },
      { id: 4, name: "Write Technical Blog", completed: false },
      { id: 5, name: "Apply 5 Jobs", completed: false },
      { id: 6, name: "Resume Review", completed: false },
    ];
  });

  const [newTask, setNewTask] = useState("");

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  function toggleTask(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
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

  function deleteTask(id) {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updatedTasks);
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
          name={task.name}
          completed={task.completed}
          onToggle={() => toggleTask(task.id)}
          onDelete={() => deleteTask(task.id)}
        />
      ))}

      <div className="add-task">
        <input
          type="text"
          placeholder="Enter today's task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTask();
            }
          }}
        />

        <button onClick={addTask}>+</button>
      </div>
    </div>
  );
}

export default TaskCard;