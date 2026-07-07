import Task from "./Task";

function TaskCard() {
  return (
    <div>
      <h2>Today's Tasks</h2>

      <Task name="Certification (1 hour)" />
      <Task name="Embedded / PLC Practice" />
      <Task name="EngineerOS Development" />
      <Task name="Write Technical Blog" />
      <Task name="Apply 5 Jobs" />
      <Task name="Resume Review" />
    </div>
  );
}

export default TaskCard;