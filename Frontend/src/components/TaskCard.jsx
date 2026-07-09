import { useState } from "react";
import Task from "./Task";

function TaskCard() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Certification (1 hour)", completed: false },
    { id: 2, name: "Embedded / PLC Practice", completed: false },
    { id: 3, name: "EngineerOS Development", completed: false },
    { id: 4, name: "Write Technical Blog", completed: false },
    { id: 5, name: "Apply 5 Jobs", completed: false },
    { id: 6, name: "Resume Review", completed: false },
  ]);

  function toggleTask(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  }

  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <div>
      <h2>Today's Tasks</h2>

      <p>
        Completed: {completedTasks} / {tasks.length}
      </p>

      {tasks.map((task) => (
        <Task
          key={task.id}
          name={task.name}
          completed={task.completed}
          onToggle={() => toggleTask(task.id)}
        />
      ))}
    </div>
  );
}

export default TaskCard;